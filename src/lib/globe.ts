// The homepage globe: a halftone earth on a canvas that flies between the stops of
// the journey as their cards scroll past. Each flight zooms out just far enough to
// see both ends, then dives into the next place. The route is drawn as a running
// stitch; Palestine is filled with cross-stitch.
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath, type GeoProjection } from 'd3-geo';

export interface Camera {
  at: [number, number];
  /** where the camera centres, if not on the pin (to frame a whole region) */
  view?: [number, number];
  zoom: number;
  /** a real stop on the route (not the overture / now views) */
  stop?: boolean;
  shape?: string;
  roots?: boolean;
  label?: string;
}

interface GlobeData {
  land: GeoJSON.Geometry;
  borders: GeoJSON.Geometry;
  states: GeoJSON.Geometry;
  shapes: Record<string, GeoJSON.Geometry>;
  dots: number[];
}

const rad = Math.PI / 180;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createGlobe(canvas: HTMLCanvasElement, cameras: Camera[], onArrive?: (i: number) => void) {
  const ctx = canvas.getContext('2d')!;
  const css = getComputedStyle(canvas);
  const color = (v: string) => css.getPropertyValue(v).trim();
  const C = {
    bg: color('--bg'),
    surface: color('--surface'),
    rule: color('--rule'),
    ruleStrong: color('--rule-strong'),
    muted: color('--muted'),
    ink: color('--ink'),
    accent: color('--accent'),
    olive: color('--olive'),
    oliveDeep: color('--olive-deep'),
    tatreez: color('--tatreez'),
  };
  const look = (c: Camera) => c.view ?? c.at;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const proj: GeoProjection = geoOrthographic().clipAngle(90).precision(0.4);
  const path = geoPath(proj, ctx);
  const graticule = geoGraticule10();

  // The route only joins real stops; the overture and "now" views sit outside it.
  const stops = cameras.map((c, i) => (c.stop ? i : -1)).filter((i) => i >= 0);
  const legs = stops.slice(1).map((to, k) => ({ from: stops[k], to }));

  let data: GlobeData | undefined;
  let dotVec: Float32Array | undefined;
  let w = 0;
  let h = 0;
  let R = 0;
  let dpr = 1;

  let active = 0;
  let cam = { lon: cameras[0].at[0], lat: cameras[0].at[1], zoom: cameras[0].zoom };
  let flight: { from: typeof cam; to: Camera; dip: number; start: number; dur: number; target: number } | undefined;
  let legT = 1; // progress of the leg flying into the active stop
  let running = false;
  let visible = true;
  let t0 = performance.now();

  // A small cross-stitch tile for Palestine.
  const stitch = (() => {
    const c = document.createElement('canvas');
    const s = 9;
    c.width = c.height = s;
    const x = c.getContext('2d')!;
    x.strokeStyle = C.tatreez;
    x.lineWidth = 1.1;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(2, 2);
    x.lineTo(s - 2, s - 2);
    x.moveTo(s - 2, 2);
    x.lineTo(2, s - 2);
    x.stroke();
    return ctx.createPattern(c, 'repeat')!;
  })();

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    R = Math.min(w, h) * 0.44;
    draw();
  }

  function setProjection(c = cam) {
    proj.translate([w / 2, h / 2]).scale(R * c.zoom).rotate([-c.lon, -c.lat]);
  }

  // How far out a flight needs to pull back so both ends fit on screen at once.
  function dipFor(a: [number, number], b: [number, number], za: number, zb: number) {
    const d = geoDistance(a, b);
    if (d < 1e-4) return Math.min(za, zb);
    return Math.min(za, zb, Math.max(0.92, 0.85 / Math.sin(Math.min(d, Math.PI * 0.98) / 2)));
  }

  function flyTo(i: number) {
    if (i === active && !flight) return;
    const prev = active;
    active = i;
    const to = cameras[i];
    legT = to.stop && cameras[prev]?.stop && Math.abs(stops.indexOf(i) - stops.indexOf(prev)) === 1 && i > prev ? 0 : 1;
    if (reduced) {
      cam = { lon: look(to)[0], lat: look(to)[1], zoom: to.zoom };
      legT = 1;
      flight = undefined;
      draw();
      onArrive?.(i);
      return;
    }
    const from = { ...cam };
    const d = geoDistance([from.lon, from.lat], look(to));
    flight = {
      from,
      to,
      dip: dipFor([from.lon, from.lat], look(to), from.zoom, to.zoom),
      start: performance.now(),
      dur: 900 + 900 * Math.min(d / Math.PI, 1) + 200 * Math.abs(Math.log(to.zoom / from.zoom)) / 3,
      target: i,
    };
    loop();
  }

  function step(now: number) {
    if (flight) {
      const t = Math.min((now - flight.start) / flight.dur, 1);
      const e = easeInOut(t);
      const interp = geoInterpolate([flight.from.lon, flight.from.lat], look(flight.to));
      const [lon, lat] = interp(e);
      const lf = Math.log(flight.from.zoom);
      const lt = Math.log(flight.to.zoom);
      const ld = Math.log(flight.dip);
      // Pull back over the first half, dive in over the second.
      const z = t < 0.5 ? lerp(lf, ld, easeInOut(t * 2)) : lerp(ld, lt, easeInOut(t * 2 - 1));
      cam = { lon, lat, zoom: Math.exp(z) };
      legT = legT < 1 ? Math.min(1, e * 1.15) : 1;
      if (t >= 1) {
        const done = flight.target;
        flight = undefined;
        legT = 1;
        onArrive?.(done);
      }
    } else if (active === 0 && !reduced) {
      // The overture drifts gently between Raleigh and Aboud.
      const base = cameras[0].at[0];
      cam.lon = base + Math.sin((now - t0) / 6000) * 9;
    }
  }

  function loop() {
    if (running || !visible) return;
    running = true;
    const tick = (now: number) => {
      step(now);
      draw(now);
      if (visible && !reduced) requestAnimationFrame(tick);
      else running = false;
    };
    requestAnimationFrame(tick);
  }

  function legPath(from: number, to: number, t: number): GeoJSON.LineString {
    const a = cameras[from].at;
    const b = cameras[to].at;
    const f = geoInterpolate(a, b);
    const n = Math.max(2, Math.ceil(geoDistance(a, b) / rad / 2) + 1);
    const coords: [number, number][] = [];
    for (let k = 0; k <= n; k++) coords.push(f((k / n) * t));
    return { type: 'LineString', coordinates: coords };
  }

  function draw(now = performance.now()) {
    if (!w) return;
    setProjection();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const z = cam.zoom;
    const cur = cameras[active];

    // Sphere
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.fillStyle = C.bg;
    ctx.fill();

    // Graticule
    ctx.beginPath();
    path(graticule);
    ctx.strokeStyle = C.rule;
    ctx.lineWidth = 0.6;
    ctx.globalAlpha = 0.7;
    ctx.stroke();
    ctx.globalAlpha = 1;

    if (data) {
      // Land
      ctx.beginPath();
      path(data.land);
      ctx.fillStyle = C.surface;
      ctx.fill();

      // Halftone grain
      if (dotVec) {
        const [cl, cp] = [cam.lon * rad, cam.lat * rad];
        const cx = Math.cos(cp) * Math.cos(cl);
        const cy = Math.cos(cp) * Math.sin(cl);
        const cz = Math.sin(cp);
        const r = Math.min(0.8 + Math.sqrt(z) * 0.35, 2.6);
        ctx.fillStyle = C.muted;
        ctx.globalAlpha = 0.45;
        const d = data.dots;
        for (let k = 0, n = dotVec.length / 3; k < n; k++) {
          if (dotVec[k * 3] * cx + dotVec[k * 3 + 1] * cy + dotVec[k * 3 + 2] * cz < 0.08) continue;
          const p = proj([d[k * 2], d[k * 2 + 1]]);
          if (!p || p[0] < -4 || p[1] < -4 || p[0] > w + 4 || p[1] > h + 4) continue;
          ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r);
        }
        ctx.globalAlpha = 1;
      }

      // Country and state lines fade in as the camera gets closer.
      const borderA = Math.min(Math.max((z - 1.3) / 1.5, 0), 1);
      if (borderA > 0) {
        ctx.globalAlpha = borderA;
        ctx.beginPath();
        path(data.borders);
        ctx.strokeStyle = C.ruleStrong;
        ctx.lineWidth = 0.7;
        ctx.stroke();
        const stateA = Math.min(Math.max((z - 2.5) / 1.5, 0), 1);
        if (stateA > 0) {
          ctx.globalAlpha = stateA * 0.8;
          ctx.beginPath();
          path(data.states);
          ctx.setLineDash([2, 3]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.globalAlpha = 1;
      }

      // Palestine is always stitched in; the active stop's shape is highlighted.
      const pal = data.shapes.c275;
      if (pal) {
        ctx.beginPath();
        path(pal);
        ctx.fillStyle = C.olive;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
        if (z > 4) {
          ctx.fillStyle = stitch;
          ctx.fill();
        }
        ctx.strokeStyle = C.tatreez;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (cur.shape && cur.shape !== 'c275' && data.shapes[cur.shape] && !flight) {
        ctx.beginPath();
        path(data.shapes[cur.shape]);
        // Land first: small islands (Gran Canaria) are too small for the base map.
        ctx.fillStyle = C.surface;
        ctx.fill();
        ctx.fillStyle = C.accent;
        ctx.globalAlpha = 0.1;
        ctx.fill();
        ctx.globalAlpha = 0.8;
        ctx.strokeStyle = C.accent;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    // Rim
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.strokeStyle = C.ruleStrong;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Route: a running stitch. Legs already travelled are faint; the one just flown
    // is drawn in as the camera moves. The overture shows only the first leg —
    // Aboud to Raleigh, the two places.
    const pos = stops.indexOf(active);
    const lastLeg = active === 0 ? 0 : pos < 0 ? legs.length : pos;
    ctx.lineCap = 'round';
    legs.forEach((leg, k) => {
      if (k >= lastLeg && !(active === 0 && k === 0)) return;
      const isCurrent = k === lastLeg - 1 && pos > 0;
      const first = k === 0;
      ctx.beginPath();
      path(legPath(leg.from, leg.to, isCurrent ? legT : 1));
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = reduced ? 0 : -now / 90;
      ctx.strokeStyle = first ? C.tatreez : C.accent;
      ctx.lineWidth = isCurrent || first ? 1.6 : 1;
      ctx.globalAlpha = isCurrent || first || pos < 0 ? 0.95 : 0.45;
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Pins: a cross-stitch X at every stop; the active one gets a diamond and a pulse.
    const centre: [number, number] = [cam.lon, cam.lat];
    stops.forEach((i) => {
      const c = cameras[i];
      if (geoDistance(c.at, centre) > Math.PI / 2 - 0.02) return;
      const p = proj(c.at);
      if (!p) return;
      const on = i === active;
      const seen = active === 0 ? i === stops[0] || i === stops[1] : pos < 0 || stops.indexOf(i) <= pos;
      const col = c.roots ? C.tatreez : C.accent;
      ctx.strokeStyle = col;
      ctx.globalAlpha = seen ? 1 : 0.35;
      const s = on ? 5 : 3;
      ctx.lineWidth = on ? 1.8 : 1.3;
      ctx.beginPath();
      ctx.moveTo(p[0] - s, p[1] - s);
      ctx.lineTo(p[0] + s, p[1] + s);
      ctx.moveTo(p[0] + s, p[1] - s);
      ctx.lineTo(p[0] - s, p[1] + s);
      ctx.stroke();
      if (on && !flight) {
        const k = reduced ? 0.4 : ((now - t0) % 1800) / 1800;
        const d = 9 + k * 14;
        ctx.globalAlpha = 1 - k;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p[0], p[1] - d);
        ctx.lineTo(p[0] + d, p[1]);
        ctx.lineTo(p[0], p[1] + d);
        ctx.lineTo(p[0] - d, p[1]);
        ctx.closePath();
        ctx.stroke();
        if (c.label) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = C.ink;
          ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
          ctx.textBaseline = 'middle';
          ctx.fillText(c.label.toUpperCase(), p[0] + 16, p[1] - 14);
        }
      }
    });
    ctx.globalAlpha = 1;
  }

  // Load the geometry after first paint.
  fetch('/globe.json')
    .then((r) => r.json())
    .then((g: GlobeData) => {
      data = g;
      const n = g.dots.length / 2;
      dotVec = new Float32Array(n * 3);
      for (let k = 0; k < n; k++) {
        const l = g.dots[k * 2] * rad;
        const p = g.dots[k * 2 + 1] * rad;
        dotVec[k * 3] = Math.cos(p) * Math.cos(l);
        dotVec[k * 3 + 1] = Math.cos(p) * Math.sin(l);
        dotVec[k * 3 + 2] = Math.sin(p);
      }
      draw();
    })
    .catch(() => {});

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) loop();
  }).observe(canvas);
  resize();
  loop();

  return { flyTo, get active() { return active; } };
}


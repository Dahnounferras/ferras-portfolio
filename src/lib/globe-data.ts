// Builds the geometry the homepage globe draws, once, at build time. Served as
// /globe.json (see pages/globe.json.ts) so the page itself stays light.
//
// - land / borders: Natural Earth 1:50m (small islands like Gran Canaria included),
//   simplified and rounded to ~1 km — plenty for a stylised globe.
// - states: US state lines, for the close-ups over the American West.
// - shapes: just the countries and states a stop highlights.
// - dots: the halftone grain printed over the land.
import { geoContains } from 'd3-geo';
import { feature, merge, mesh } from 'topojson-client';
import { presimplify, simplify, quantile } from 'topojson-simplify';
import type { Topology, GeometryCollection } from 'topojson-specification';
import world50 from 'world-atlas/countries-50m.json';
import land110 from 'world-atlas/land-110m.json';
import usStates from 'us-atlas/states-10m.json';
import { journey } from '../data/journey';

type Geo = GeoJSON.Geometry;

// Round every coordinate to 2 decimals (~1 km) and drop the repeats that leaves.
// Islands too small to survive the rounding (fewer than 4 points) are dropped.
function round(geom: Geo): Geo {
  const r = (n: number) => Math.round(n * 100) / 100;
  const ring = (pts: number[][]) =>
    pts.map(([x, y]) => [r(x), r(y)]).filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);
  const poly = (rings: number[][][]) => {
    const out = rings.map(ring);
    return out[0]?.length >= 4 ? out.filter((rg) => rg.length >= 4) : [];
  };
  switch (geom.type) {
    case 'Polygon':
      return { type: 'Polygon', coordinates: poly(geom.coordinates) };
    case 'MultiPolygon':
      return { type: 'MultiPolygon', coordinates: geom.coordinates.map(poly).filter((p) => p.length) };
    case 'LineString':
      return { type: 'LineString', coordinates: ring(geom.coordinates) };
    case 'MultiLineString':
      return { type: 'MultiLineString', coordinates: geom.coordinates.map(ring).filter((l) => l.length >= 2) };
    default:
      return geom;
  }
}

function slim<T extends Topology>(topo: T, keep: number): T {
  const pre = presimplify(topo);
  return simplify(pre, quantile(pre, keep)) as T;
}

export function buildGlobe() {
  const world = slim(world50 as unknown as Topology, 0.09);
  const countries = world.objects.countries as GeometryCollection;
  const states = slim(usStates as unknown as Topology, 0.15);
  const stateObj = states.objects.states as GeometryCollection;

  const land = round(merge(world, countries.geometries as never));

  const borders = round(mesh(world, countries, (a, b) => a !== b));
  const stateLines = round(mesh(states, stateObj, (a, b) => a !== b));

  const wantCountries = new Set(journey.map((s) => s.country).filter(Boolean));
  const wantStates = new Set(journey.map((s) => s.state).filter(Boolean));
  const shapes: Record<string, Geo> = {};
  // Highlighted shapes keep more detail than the base map: they're seen up close.
  const fullWorld = world50 as unknown as Topology;
  const fullStates = slim(usStates as unknown as Topology, 0.5);
  for (const f of feature(fullWorld, fullWorld.objects.countries as GeometryCollection).features) {
    if (wantCountries.has(String(f.id)) && f.geometry) shapes[`c${f.id}`] = round(f.geometry);
  }
  if (wantCountries.has(PALESTINE)) shapes[`c${PALESTINE}`] = round(historicPalestine(fullWorld));
  for (const f of feature(fullStates, fullStates.objects.states as GeometryCollection).features) {
    if (wantStates.has(String(f.id)) && f.geometry) shapes[`s${f.id}`] = round(f.geometry);
  }

  return { land, borders, states: stateLines, shapes, dots: halftone() };
}

// All of historic Palestine, river to sea: the West Bank, Gaza and the land between,
// as one shape. Natural Earth's Israel outline also takes in the occupied Golan
// Heights, which were Syrian and never part of Palestine, so that bulge is cut off
// and the border traced down the Jordan and the Sea of Galilee's east shore instead.
const PALESTINE = '275';
function historicPalestine(world: Topology): Geo {
  const countries = world.objects.countries as GeometryCollection;
  const merged = merge(world, countries.geometries.filter((g) => g.id === PALESTINE || g.id === '376') as never);
  const golan = ([lon, lat]: number[]) => lon > 35.66 && lat > 32.68;
  const jordan = [
    [35.65, 33.22],
    [35.63, 33.1],
    [35.63, 33.0],
    [35.65, 32.9],
    [35.65, 32.75],
  ];
  return {
    type: 'MultiPolygon',
    coordinates: merged.coordinates.map((poly) =>
      poly.map((ring) => {
        const first = ring.findIndex(golan);
        if (first < 0) return ring;
        const last = ring.length - 1 - [...ring].reverse().findIndex(golan);
        return [...ring.slice(0, first), ...jordan, ...ring.slice(last + 1)];
      }),
    ),
  };
}

// An even grid of points over the land, ~1.5° apart, spaced wider in longitude
// towards the poles so the dots don't bunch up.
function halftone(step = 1.5) {
  const topo = land110 as unknown as Topology;
  const land = feature(topo, topo.objects.land as GeometryCollection);
  const out: number[] = [];
  for (let lat = -58; lat <= 84; lat += step) {
    const dLon = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
    const offset = (Math.round(lat / step) % 2) * (dLon / 2);
    for (let lon = -180 + offset; lon < 180; lon += dLon) {
      if (geoContains(land, [lon, lat])) out.push(Math.round(lon * 10) / 10, Math.round(lat * 10) / 10);
    }
  }
  return out;
}

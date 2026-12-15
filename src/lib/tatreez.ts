/**
 * Tatreez — Palestinian cross-stitch. Each motif is a grid: `x` = one stitch, `.` = bare cloth.
 * Rendered by components/Tatreez.astro, one "X" per stitch.
 */
export const motifs = {
  // Eight-pointed star — one of the most common tatreez motifs.
  star: [
    '.....x.....',
    '....xxx....',
    '..x..x..x..',
    '...x.x.x...',
    '.x..xxx..x.',
    'xxxxx.xxxxx',
    '.x..xxx..x.',
    '...x.x.x...',
    '..x..x..x..',
    '....xxx....',
    '.....x.....',
  ],
  // Small diamond, used as a bullet / section mark.
  diamond: ['..x..', '.x.x.', 'x.x.x', '.x.x.', '..x..'],
  // Cypress tree (sarw).
  cypress: [
    '...x...',
    '..xxx..',
    '...x...',
    '.xxxxx.',
    '...x...',
    'xxxxxxx',
    '...x...',
    '.xxxxx.',
    '...x...',
    '...x...',
    '..xxx..',
  ],
} as const;

export type MotifName = keyof typeof motifs;

export function stitches(rows: readonly string[]) {
  const out: { x: number; y: number }[] = [];
  rows.forEach((row, y) => [...row].forEach((c, x) => c === 'x' && out.push({ x, y })));
  return { cells: out, w: rows[0].length, h: rows.length };
}

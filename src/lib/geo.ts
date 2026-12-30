/** The part of Bangladesh the map shows: its eastern side, hills to sea. */
const NORTH = 25.4;
const SOUTH = 20.95;
const WEST = 90.55;
const EAST = 92.75;
const HEIGHT = 760;

const PER_LAT = HEIGHT / (NORTH - SOUTH);
// Lines of longitude close in towards the poles, so a degree east is shorter.
const PER_LON = PER_LAT * Math.cos((23.3 * Math.PI) / 180);

export const MAP = {
  north: NORTH,
  south: SOUTH,
  west: WEST,
  east: EAST,
  height: HEIGHT,
  width: (EAST - WEST) * PER_LON,
};

export const project = (lat: number, lon: number) => ({
  x: (lon - WEST) * PER_LON,
  y: (NORTH - lat) * PER_LAT,
});

/** How far south a latitude is between two ends: 0 is north, 1 is south. */
export const southness = (lat: number, south: number, north: number) => (north - lat) / (north - south);

/**
 * Moves sorted positions at least `gap` apart, as little as possible, and
 * keeps them between `min` and `max`. Used for the names beside the map.
 */
export function spread(wanted: number[], gap: number, min: number, max: number): number[] {
  // Take the even gaps away, so "far enough apart" becomes "not decreasing".
  // Neighbours that decrease are joined and share their average.
  const groups: { sum: number; count: number }[] = [];
  wanted.forEach((value, i) => {
    groups.push({ sum: value - i * gap, count: 1 });
    while (groups.length > 1) {
      const last = groups[groups.length - 1]!;
      const before = groups[groups.length - 2]!;
      if (before.sum / before.count <= last.sum / last.count) break;
      groups.splice(-2, 2, { sum: before.sum + last.sum, count: before.count + last.count });
    }
  });

  const highest = max - (wanted.length - 1) * gap;
  return groups
    .flatMap((g) => Array<number>(g.count).fill(g.sum / g.count))
    .map((value, i) => Math.max(min, Math.min(highest, value)) + i * gap);
}

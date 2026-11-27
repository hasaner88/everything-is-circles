// Preset drawings for chapter IV, as closed point lists (y points down, any scale;
// they are centred and scaled when loaded). Drawn by hand for this project.

const star = (() => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 0.4 : 1;
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  return pts;
})();

// the classic heart curve: x = 16 sin³t, y = 13 cos t − 5 cos 2t − 2 cos 3t − cos 4t (y up → flipped)
const heart = Array.from({ length: 160 }, (_, i) => {
  const t = (i / 160) * Math.PI * 2;
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [x, -y];
});

// a cat's head: chin, left cheek, left ear, crown, right ear, right cheek
const cat = [
  [50, 90], [40, 89], [31, 85], [23, 78], [18, 69], [15, 59], [16, 49], [19, 40],
  [17, 28], [16, 16], [18, 9], [25, 13], [32, 20], [39, 27],
  [45, 25.5], [50, 25], [55, 25.5], [61, 27],
  [68, 20], [75, 13], [82, 9], [84, 16], [83, 28], [81, 40],
  [84, 49], [85, 59], [82, 69], [77, 78], [69, 85], [60, 89],
];

// "VIZJA" written in one pen stroke, closed by an underline back to the lead-in
const vizja = [
  [2, 58], [6, 10],                       // lead-in up to the top of the V
  [18, 50], [30, 10],                     // V
  [38, 10], [38, 50],                     // across and down: I
  [48, 50], [70, 50], [48, 50], [70, 10], [48, 10],   // Z, drawn from the bottom
  [70, 10], [79, 10], [93, 10], [88, 10], // along the top to J's bar
  [88, 42], [86, 48], [80, 51], [74, 47], // J's stem and hook
  [87, 53], [100, 50],                    // join to A
  [105, 33], [119, 33], [105, 33],        // A's crossbar
  [112, 10], [124, 50], [128, 58],        // A
  [64, 59], [2, 58],                      // underline back home
];

export const PRESETS = { star, heart, cat, vizja };

/** Centre on the bounding box and scale so the farthest point is at `radius`. */
export function normalise(points, radius = 0.85) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of points) {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  let far = 0;
  for (const [x, y] of points) far = Math.max(far, Math.hypot(x - cx, y - cy));
  const s = far ? radius / far : 1;
  return points.map(([x, y]) => [(x - cx) * s, (y - cy) * s]);
}

// Regenerate each master by painting on transparent layers in Underpaint.
// Every shape here is a sequence of basic round ink marks.
import { studio, seq } from "../xenobloom/studio.mjs";
import { resolve } from "node:path";
import { writeFileSync } from "node:fs";
const { sin, cos, PI, round } = Math,
  tau = 2 * PI;
const ink = "#000000",
  cut = "#ffffff";
let strokes, seed;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function line(d, pts, a = 1, color = ink) {
  strokes.push({
    diameter: round(d),
    color,
    opacity01: a,
    points: pts.map(([x, y, p = 1]) => [round(160 + x), round(160 + y), p]),
  });
}
const dot = (x, y, d, a = 1, c = ink) => line(d, [[x, y]], a, c);
const wave = (d, f, a = 1, c = ink, n = 70) => line(d, seq(n, f), a, c);
const ring = (x, y, w, h, d, a = 1, c = ink, k = 0) =>
  wave(
    d,
    (t) => [x + w * cos(t * tau) + k * h * sin(t * tau), y + h * sin(t * tau)],
    a,
    c,
    130,
  );
const radial = (r, t) => [r * cos(t), r * sin(t)];
const both = (f) => [-1, 1].forEach(f);
const times = (n, f) => {
  for (let i = 0; i < n; i++) f(i);
};
const garden = [];
function grow(
  id,
  name,
  size,
  spacing,
  rotation,
  variants,
  color,
  paint,
  flow = 1,
  floor = 0.26,
) {
  garden.push({
    recipe: {
      id,
      name,
      size,
      spacing,
      rotation,
      flow,
      pressure_size: [
        [0, floor],
        [0.5, 0.57 + floor * 0.28],
        [1, 1],
      ],
      tip_layers: seq(variants - 1, (_, i) => i + 1),
    },
    color,
    paint,
  });
}

import { mkdirSync } from "node:fs";
import { titles } from "./collections.mjs";
export { wave, line, ring, dot, radial, times, both, cut, ink, rnd, tau, seq };
export const turn = "drawingangle",
  fixed = "fixed",
  scatter = "fuzzy";
export function brush(
  name,
  color,
  spacing,
  paint,
  rotation = turn,
  cells = 1,
  size = 124,
  flow = 1,
  floor = 0.18,
) {
  grow(
    name.toLowerCase().replaceAll(" ", "-"),
    name,
    size,
    spacing,
    rotation,
    cells,
    "#" + color,
    paint,
    flow,
    floor,
  );
}
export function orbit(n, f, offset = 0) {
  times(n, (i) => f(offset + (tau * i) / n, i));
}
export function petal(x, y, a, length, width, d = 5, bend = 0) {
  both((s) =>
    wave(d, (t) => {
      const w = (bend + s * width) * sin(PI * t);
      return [
        x + length * t * cos(a) - w * sin(a),
        y + length * t * sin(a) + w * cos(a),
        0.16 + 0.84 * sin(PI * t),
      ];
    }),
  );
}
export function polygon(n, r, d = 5, offset = -Math.PI / 2, step = 1) {
  line(
    d,
    seq(n, (_, i) => radial(r, offset + (tau * i * step) / n)),
  );
}
export function circle(r, d = 5, a = 1, c = ink) {
  ring(0, 0, r, r, d, a, c);
}
export async function render(key) {
  if (!Object.hasOwn(titles, key) || garden.length !== 8)
    throw Error("Expected one complete collection");
  for (const name of ["packs", "masters", "proofs"])
    mkdirSync(key + "/" + name, { recursive: true });
  process.chdir(key);
  const { call, batch, close } = studio();
  try {
    const records = [];
    for (const [n, { recipe, color, paint }] of garden.entries()) {
      records.push({ source: "studio", recipe, color });
      if (process.argv.length > 2 && !process.argv.includes(recipe.id))
        continue;
      await call("canvas_new", {
        width: 320,
        height: 320,
        transparent: true,
        discard_unsaved: true,
      });
      for (const [i, id] of recipe.tip_layers.entries()) {
        if (i) await call("layer", { action: "create", name: "Cell " + id });
        seed = 1081 + n * 5303 + i * 167;
        strokes = [];
        paint(i);
        await batch(strokes);
        if (i) await call("layer", { action: "update", id, visible: false });
      }
      await call("save", {
        path: resolve("masters", recipe.id + ".underpaint"),
        initialize_depth: false,
        overwrite: true,
      });
      console.log(recipe.name, recipe.tip_layers.length);
    }
    writeFileSync("recipes.json", JSON.stringify(records, null, 2) + "\n");
  } finally {
    close();
  }
}

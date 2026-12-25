import { studio, seq } from "./studio.mjs";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
const garden = JSON.parse(readFileSync("recipes.json"));
const { call, batch, close } = studio("xenobloom.brushpack");
try {
  const catalog = (await call("brushes")).brushes;
  const brush = (i) =>
    catalog.find((b) => b.id.endsWith("-" + garden[i].recipe.id)).id;
  const width = 1300,
    height = 1720;
  await call("canvas_new", { width, height });
  await call("gradient", {
    action: "create",
    name: "Night",
    x0: 0,
    y0: 0,
    x1: 900,
    y1: 1650,
    stops: ["#191632", "#0a1725", "#180f25"].map((color, i) => ({
      position: i / 2,
      color,
    })),
  });
  await call("layer", { action: "create", name: "Specimens" });
  async function label(x, y, text, height, color, bold = false, tracking = 0) {
    await call("set_color", { color });
    await call("draw_text", {
      x,
      y,
      text,
      height,
      face: "liberation_sans",
      bold,
      tracking,
    });
  }
  const marks = [];
  for (const [i, { recipe, color }] of garden.entries()) {
    const x = 52 + (i % 2) * 620,
      y = 199 + Math.floor(i / 2) * 188;
    marks.push({
      diameter: 1,
      color: "#414358",
      points: [
        [x, y],
        [x + 572, y],
      ],
    });
    marks.push({
      brush_id: brush(i),
      diameter: 114,
      color,
      seed: i + 6,
      points: [[x + 54, y + 110, 1]],
    });
    marks.push({
      brush_id: brush(i),
      diameter: Math.min(124, recipe.size + 15),
      color,
      seed: i + 35,
      points: seq(70, (t) => [
        Math.round(x + 144 + t * 408),
        Math.round(y + 110 + 23 * Math.sin(t * 6.28)),
        0.12 + 0.88 * Math.sin(Math.PI * t) ** 0.72,
      ]),
    });
  }
  for (const [i, x, y, d] of [
    [15, 817, 89, 164],
    [14, 1093, 100, 182],
    [8, 951, 92, 139],
    [7, 1225, 72, 100],
  ])
    marks.push({
      brush_id: brush(i),
      diameter: d,
      color: garden[i].color,
      seed: 13,
      points: [[x, y, 1]],
    });
  await batch(marks);
  await label(
    52,
    30,
    "UNDERPAINT    /    SPECIMEN  01",
    20,
    "#82dcca",
    true,
    3,
  );
  await label(48, 63, "XENOBLOOM", 92, "#fff1e2", true, 3);
  for (const [i, { recipe, color }] of garden.entries()) {
    const x = 52 + (i % 2) * 620,
      y = 214 + Math.floor(i / 2) * 188;
    await label(x, y, String(i + 1).padStart(2, "0"), 21, color, true);
    await label(x + 50, y, recipe.name, 23, "#f8efe7", true);
  }
  await call("export", { path: resolve("Xenobloom.png"), overwrite: true });
} finally {
  close();
}

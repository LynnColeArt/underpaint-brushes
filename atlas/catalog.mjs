import { studio, seq } from "../xenobloom/studio.mjs";
import { titles } from "./collections.mjs";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const keys = Object.keys(titles),
  packs = keys.map((k) => k + "/" + k + ".brushpack");
const profile = process.argv[2] === "--verify-profile";
const { call, batch, close } = studio(profile ? null : packs, { profile });
try {
  const catalog = (await call("brushes")).brushes;
  const index = [],
    marks = [];
  for (const [row, key] of keys.entries()) {
    const prefix = createHash("sha256")
      .update(readFileSync(packs[row]))
      .digest("hex")
      .slice(0, 16);
    const recipes = JSON.parse(readFileSync(key + "/recipes.json"));
    for (const [i, { recipe, color }] of recipes.entries()) {
      const brush_id = prefix + "-" + recipe.id;
      assert.equal(
        catalog.filter((b) => b.id === brush_id).length,
        1,
        brush_id,
      );
      index.push({
        collection: titles[key],
        name: recipe.name,
        brush_id,
        diameter: recipe.size,
        cells: recipe.tip_layers.length,
      });
      marks.push({
        brush_id,
        diameter: 132,
        seed: 12,
        color,
        points: [[110 + 180 * i, 206 + row * 205, 1]],
      });
    }
  }
  assert.equal(new Set(index.map((b) => b.brush_id)).size, 64);
  console.log(
    index.length,
    "unique brushes found in MCP catalog of",
    catalog.length,
  );
  if (profile) {
    await call("canvas_new", { width: 640, height: 640, transparent: true });
    await batch(
      marks.map((m, i) => ({
        ...m,
        diameter: 60,
        points: seq(6, (t) => [
          Math.round(20 + 80 * (i % 8) + 40 * t),
          40 + 80 * Math.floor(i / 8),
          0.2 + 0.8 * t,
        ]),
      })),
    );
    console.log("Regular profile drawing check complete");
  } else {
    await call("canvas_new", { width: 1480, height: 1750 });
    await call("gradient", {
      action: "create",
      name: "Midnight",
      x0: 0,
      y0: 0,
      x1: 1479,
      y1: 1749,
      stops: ["#19162d", "#091723", "#181427"].map((color, i) => ({
        color,
        position: i / 2,
      })),
    });
    await call("layer", { action: "create", name: "Atlas" });
    await batch(marks);
    async function label(
      x,
      y,
      text,
      height,
      color,
      tracking = 0,
      bold = false,
    ) {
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
    await label(38, 24, "ATLAS", 62, "#fff1df", 6, true);
    await label(
      324,
      47,
      "UNDERPAINT    /    64 BRUSHES     +     " +
        index.reduce((n, r) => n + r.cells, 0) +
        " TIPS",
      22,
      "#83e7da",
      3,
      true,
    );
    for (const [row, key] of keys.entries()) {
      const y = 102 + 205 * row;
      await label(
        38,
        y,
        "0" + (row + 1) + "     " + titles[key].toUpperCase(),
        21,
        "#ffdbad",
        3,
        true,
      );
      for (let j = 0; j < 8; j++) {
        const name = index[row * 8 + j].name;
        await label(
          Math.round(110 + 180 * j - 4.2 * name.length),
          y + 171,
          name,
          18,
          "#d4dee9",
        );
      }
    }
    await call("export", { path: resolve("Atlas.png"), overwrite: true });
    writeFileSync("brushes.json", JSON.stringify(index, null, 2) + "\n");
  }
} finally {
  close();
}

// Exercise the layer's physical medium and depth controls with the installed tips.
import { studio } from "../xenobloom/studio.mjs";
import { titles } from "./collections.mjs";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const { call, close } = studio(
  Object.keys(titles).map((k) => k + "/" + k + ".brushpack"),
);
try {
  const index = JSON.parse(readFileSync("brushes.json"));
  for (const { brush_id } of index)
    for (const far of [15, 65]) {
      await call("canvas_new", {
        width: 192,
        height: 112,
        transparent: true,
        discard_unsaved: true,
      });
      await call("depth", { action: "create", layer_id: 1, value: 0.25 });
      await call("pigment", {
        action: "configure",
        layer_id: 1,
        medium: "watercolor",
        pigment: "ultramarine",
        water: 0.85,
        seed: 71,
      });
      await call("stroke", {
        layer_id: 1,
        tool: "pencil",
        brush_id,
        diameter: 88,
        points: [
          [32, 56, 0.5],
          [157, 56, 1],
        ],
        depth_brush: { near: 0, far, far_size: 60 },
      });
      await call("pigment", { action: "advance", layer_id: 1, steps: 2 });
      const check = await call("pigment", {
        action: "inspect",
        layer_id: 1,
        x: 94,
        y: 56,
      });
      assert.equal(check.ticks, 2);
      assert.equal(check.tiles > 0, far > 25, brush_id);
    }
  console.log(
    index.length,
    "brushes passed depth exclusion and watercolor deposition",
  );
} finally {
  close();
}

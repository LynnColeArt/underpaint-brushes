// Regenerate each master by painting on transparent layers in Underpaint.
// Every shape here is a sequence of basic round ink marks.
import { studio, seq } from "./studio.mjs";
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

grow(
  "helix-loom",
  "Helix Loom",
  96,
  0.068,
  "drawingangle",
  1,
  "#67efde",
  () => {
    for (const r of [135, 104, 73]) {
      ring(0, 0, 52, r, 5, 0.82, ink, 0.48);
      ring(0, 0, 47, r - 5, 2, 0.5, ink, 0.48);
    }
  },
  0.65,
  0.06,
);
grow(
  "ivory-spine",
  "Ivory Spine",
  98,
  0.24,
  "drawingangle",
  1,
  "#ffb48c",
  () => {
    both((s) => {
      for (let i = 0; i < 3; i++)
        wave(
          17 - i * 5,
          (t) => [
            22 - 101 * t * t + i * 13,
            s * (10 + (111 - 17 * i) * sin(1.7 * t)),
            1 - 0.85 * t,
          ],
          1 - i * 0.18,
        );
      wave(11, (t) => [8 + 35 * t, s * (10 + 44 * t * t), 1 - 0.8 * t]);
    });
    dot(4, 0, 49);
    dot(4, 0, 26, 1, cut);
    dot(4, 0, 12);
  },
);
grow(
  "tesla-roots",
  "Tesla Roots",
  126,
  0.38,
  "drawingangle",
  3,
  "#c4a1ff",
  () => {
    function spark(x, y, k, r, depth) {
      const pts = [[x, y]];
      for (let i = 1; i <= 9; i++) {
        const ang = k + rnd() * 1.5 - 0.75;
        x += (cos(ang) * r) / 9;
        y += (sin(ang) * r) / 9;
        pts.push([x, y, 1 - (0.5 * i) / 9]);
        if (depth > 0 && (i === 3 || i === 6))
          spark(
            x,
            y,
            k + (rnd() < 0.5 ? 1 : -1) * (0.6 + rnd() * 0.45),
            r * 0.43,
            depth - 1,
          );
      }
      line(2 + depth, pts, 0.5 + 0.16 * depth);
    }
    both((s) => spark(0, 0, s * 1.23, 126, 3));
    line(6, [
      [-78, 0],
      [0, 0],
      [78, 3],
    ]);
  },
);
grow(
  "serpent-mail",
  "Serpent Mail",
  104,
  0.32,
  "drawingangle",
  1,
  "#8cd4ff",
  () => {
    for (let i = -2; i <= 2; i++) {
      const x = i % 2 ? 26 : -26,
        y = i * 52;
      wave(6, (t) => [x + 40 * sin(t * PI), y + 60 * t - 30]);
      for (let k = 1; k < 4; k++)
        wave(
          3,
          (t) => [x + 40 * sin(t * PI) - k * 9, y + (60 - k * 6) * (t - 0.5)],
          0.88 - k * 0.15,
        );
      dot(x + 9, y, 10);
    }
  },
);
grow("many-eyes", "Many Eyes", 125, 1.08, "fixed", 4, "#ffc65c", (v) => {
  const h = [62, 36, 61, 16][v],
    cx = [-22, 19, 0, 0][v];
  both((s) => {
    wave(19, (t) => [
      260 * t - 130,
      s * h * sin(t * PI),
      0.1 + 0.9 * sin(PI * t) ** 0.55,
    ]);
    times(12, (i) => {
      const t = (i + 1) / 13;
      line(7, [
        [260 * t - 130, s * h * sin(t * PI)],
        [292 * t - 146, s * (h + 12 + 28 * rnd()) * sin(t * PI), 0.15],
      ]);
    });
    wave(4, (t) => [224 * t - 112, s * (h + 27) * sin(PI * t)], 0.75);
  });
  const r = h * 0.82;
  ring(cx, 0, r, r, 6);
  dot(cx, 0, 1.13 * r);
  times(32, (i) =>
    line(
      3,
      [
        [cx + r * 0.58 * cos((i * tau) / 32), r * 0.58 * sin((i * tau) / 32)],
        [cx + r * 0.9 * cos((i * tau) / 32), r * 0.9 * sin((i * tau) / 32)],
      ],
      0.7,
    ),
  );
  dot(cx - r * 0.28, -r * 0.24, 0.36 * r, 1, cut);
  dot(cx + r * 0.2, r * 0.31, 0.13 * r, 1, cut);
});
grow(
  "thorn-waltz",
  "Thorn Waltz",
  120,
  0.64,
  "drawingangle",
  1,
  "#f799c6",
  () => {
    line(8, [
      [-125, 0],
      [125, 0],
    ]);
    both((s) => {
      wave(18, (t) => [s * (-88 + 89 * t), s * 66 * sin(PI * t), 1 - 0.65 * t]);
      wave(
        11,
        (t) => {
          const b = PI * 0.28 + t * PI * 3.5,
            r = 54 * (1 - t) + 3;
          return [s * (24 + r * cos(b)), s * (70 + r * sin(b)), 1 - 0.82 * t];
        },
        1,
        ink,
        140,
      );
      wave(14, (t) => [
        s * (68 - 110 * t),
        s * (7 + 118 * t - 28 * t * t),
        1 - 0.9 * t,
      ]);
      dot(s * 31, s * 70, 16);
    });
  },
);
grow(
  "glass-reef",
  "Glass Reef",
  142,
  0.52,
  "drawingangle",
  3,
  "#a3ebff",
  () => {
    line(7, [
      [-105, 0],
      [105, 0],
    ]);
    both((s) =>
      times(4, (i) => {
        const x = (i - 1.5) * 44,
          h = (i === 1 ? 118 : 35) + rnd() * 25,
          w = 9 + 11 * rnd(),
          k = 0.3 * x + 25 * rnd() - 10;
        const top = [x + k, h * s],
          b = [x + k * 0.7 - w, h * s * 0.72],
          c = [x + k * 0.7 + w, h * s * 0.72],
          m = [x + k * 0.69 + w * 0.36, h * s * 0.55];
        line(4, [[x - w * 0.6, 0], b, top, c, [x + w * 0.6, 0]]);
        line(3, [b, m, c]);
        line(3, [top, m, [x + w * 0.26, 0]]);
        times(5, (j) =>
          line(
            3,
            [
              [x - w * 0.59 + j * w * 0.14, 0],
              [b[0] + j * w * 0.2, b[1] - s * j * 3],
            ],
            0.45,
          ),
        );
      }),
    );
  },
);
grow("eclipse-dust", "Eclipse Dust", 136, 0.68, "fuzzy", 4, "#ffe28e", () => {
  const r = 21 + 30 * rnd();
  ring(0, 0, r, r, 5);
  ring(0, 0, r - 8, r - 8, 2, 0.67);
  times(48, (i) => {
    const k = (i * tau) / 48;
    line(i % 4 === 0 ? 6 : 3, [
      radial(r + 6, k),
      [...radial(r + 12 + (i % 4 === 0 ? 60 : 18) * rnd(), k), 0.18],
    ]);
  });
  times(23, (i) => {
    const [x, y] = radial(87 + rnd() * 56, tau * rnd()),
      d = 3 + rnd() * 11;
    dot(x, y, d, 0.75);
    if (i < 4) {
      line(4, [
        [x - d * 1.5, y, 0.2],
        [x, y],
        [x + d * 1.5, y, 0.2],
      ]);
      line(4, [
        [x, y - d * 2, 0.2],
        [x, y],
        [x, y + d * 2, 0.2],
      ]);
    }
  });
});
grow("moth-radio", "Moth Radio", 150, 1.16, "fixed", 3, "#f8a5bb", (v) => {
  both((s) => {
    for (const k of [-1, 1]) {
      const w = k < 0 ? 139 : 79 + v * 11,
        h = k < 0 ? 92 - v * 13 : 95 + v * 9;
      const fan = (t, r) => [
        s *
          (10 +
            r * w * (0.77 + 0.23 * cos(t * PI)) * (1 + 0.05 * sin(9 * PI * t))),
        k * (r * h * (1.12 - 1.43 * t) + 11),
      ];
      times(18, (i) => {
        const t = i / 17;
        line(7, [[0, 0], fan(t, 0.78), [...fan(t, 1), 0.45]], 0.37);
      });
      for (const r of [0.35, 0.69, 0.88, 1])
        wave(r == 1 ? 8 : 4, (t) => fan(t, r));
      line(6, [fan(0, 1), [0, 0], fan(1, 1)]);
      const [x, y] = fan(0.37, 0.65);
      dot(x, y, 37);
      dot(x, y, 25, 1, cut);
      dot(x, y, 15);
    }
    wave(5, (t) => [s * 48 * t * t, -30 - t * 74, 1 - t * 0.75]);
    dot(s * 48, -104, 10);
  });
  line(20, [
    [0, -42],
    [0, 0],
    [0, 74, 0.25],
  ]);
  dot(0, -46, 23);
});
grow("deep-foam", "Deep Foam", 110, 0.43, "fuzzy", 3, "#72ebc4", () => {
  const cells = [];
  times(700, () => {
    const [x, y] = radial(Math.sqrt(rnd()) * 135, rnd() * tau);
    const r = Math.min(
      149 - Math.hypot(x, y),
      5 + 38 * rnd(),
      ...cells.map(([u, v, d]) => Math.hypot(x - u, y - v) - d - 3),
    );
    if (r < 5 || cells.length > 45) return;
    cells.push([x, y, r]);
    ring(x, y, r, r, r > 19 ? 4 : 3, 0.86);
    if (r > 14)
      wave(
        5,
        (t) => [
          x + (r - 6) * cos(3.4 + t * 1.2),
          y + (r - 6) * sin(3.4 + t * 1.2),
          0.45 + 0.55 * sin(PI * t),
        ],
        1,
        ink,
        20,
      );
  });
});
grow("neon-kelp", "Neon Kelp", 133, 0.52, "drawingangle", 2, "#bce871", () => {
  both((s) => {
    const point = (t) => [s * (14 * sin(t * 5) - 39 * t), s * 137 * t];
    wave(9, point);
    times(11, (i) => {
      const t = (i + 1) / 13,
        [x, y] = point(t);
      both((k) =>
        wave(
          12,
          (q) => [
            x + s * k * (53 - 33 * t) * q,
            y + s * (22 * q * q + 7 * q),
            0.13 + 0.87 * sin(q * PI),
          ],
          0.92,
          ink,
          30,
        ),
      );
    });
    dot(...point(1), 10);
  });
  line(6, [
    [-104, 0],
    [104, 0],
  ]);
});
grow("data-rot", "Data Rot", 97, 0.31, "drawingangle", 3, "#ff835e", () => {
  times(37, (i) => {
    const x = -60 + rnd() * 87,
      y = rnd() * 272 - 136;
    const w = 5 + rnd() * 100;
    line(
      i % 5 === 0 ? 11 : 3,
      [
        [x, y],
        [x + w, y],
      ],
      0.35 + 0.65 * rnd(),
    );
    if (i % 6 === 0)
      line(4, [
        [x - 18, y - 5],
        [x - 18, y + 6],
      ]);
  });
});
grow(
  "silk-engine",
  "Silk Engine",
  124,
  0.022,
  "drawingangle",
  1,
  "#bca3ff",
  () => {
    times(23, (i) => {
      const y = (i - 11) * 12;
      dot(
        52 * cos(i * 0.56),
        y,
        i % 4 === 0 ? 10 : 6,
        0.8 + 0.2 * cos(i * 0.6),
      );
    });
  },
  0.73,
  0.03,
);
grow(
  "pulp-fiction",
  "Pulp Fiction",
  99,
  0.91,
  "drawingangle",
  1,
  "#ff90aa",
  () => {
    for (let i = -5; i <= 5; i++)
      for (let j = -5; j <= 5; j++) {
        const x = i * 26 + (j % 2) * 13,
          y = j * 26,
          r = Math.hypot(x, y);
        if (r < 149) dot(x, y, 3 + 21 * (1 - r / 150));
      }
  },
);
grow("ghost-orchid", "Ghost Orchid", 142, 0.98, "fuzzy", 3, "#ffc982", (v) => {
  const count = 6 + v;
  times(count, (i) => {
    const k = (tau * i) / count,
      wide = 0.38 + rnd() * 0.24;
    times(6, (j) =>
      wave(
        j === 0 ? 5 : 2,
        (t) => {
          const r = 9 + (128 - j * 8) * sin(t * PI) ** 0.8;
          return radial(r, k + wide * cos(t * PI) + 0.26 * sin(t * PI));
        },
        1 - 0.12 * j,
      ),
    );
  });
  ring(0, 0, 21, 21, 5);
  dot(0, 0, 15);
});
grow("quasar", "Quasar", 164, 0.78, "fuzzy", 3, "#7edcff", () => {
  times(78, (i) => {
    const k = tau * rnd(),
      r = 32 + 110 * rnd();
    line(
      i % 5 ? 3 : 7,
      [[...radial(3, k), 0.18], radial(r * 0.67, k), [...radial(r, k), 0.1]],
      0.3 + 0.7 * rnd(),
    );
    if (i % 4 === 0) dot(...radial(r + 6, k), 6);
  });
  dot(0, 0, 39);
});
const { call, batch, close } = studio();
try {
  const records = [];
  for (const [n, { recipe, color, paint }] of garden.entries()) {
    records.push({ source: "studio", recipe, color });
    if (process.argv.length > 2 && !process.argv.includes(recipe.id)) continue;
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

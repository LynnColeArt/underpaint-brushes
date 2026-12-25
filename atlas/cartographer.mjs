import {
  brush,
  turn,
  fixed,
  orbit,
  petal,
  circle,
  wave,
  line,
  ring,
  dot,
  radial,
  times,
  both,
  rnd,
  seq,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
brush(
  "High Pass",
  "ffe4b1",
  0.69,
  () => {
    const x = 50 * rnd() - 25,
      y = -80 - 48 * rnd();
    line(8, [
      [-128, 81],
      [x, y],
      [128, 81],
    ]);
    line(5, [
      [x, y],
      [x - 8, y + 68],
      [x + 24, 40],
      [x + 18, 85],
    ]);
    times(14, (i) => {
      const t = (i + 1) / 15;
      line(4, [
        [x + (128 - x) * t, y + (81 - y) * t],
        [x + 17 * t, y + (81 - y) * t + 40 * t],
      ]);
    });
  },
  fixed,
  4,
);
brush(
  "Black Forest",
  "a5edab",
  0.42,
  () => {
    const h = 170 + 85 * rnd();
    line(9, [
      [0, 122],
      [0, 110 - h],
    ]);
    times(19, (i) => {
      const t = i / 19,
        y = 111 - h + t * h * 0.68;
      both((s) =>
        line(11, [
          [0, y],
          [s * (18 + t * 54), y + 24 + 25 * rnd(), 0.15],
        ]),
      );
    });
  },
  fixed,
  3,
);
brush(
  "Wind Rose",
  "ffc172",
  1.07,
  () => {
    circle(87, 5);
    circle(97);
    orbit(8, (a, i) => {
      const r = i % 2 ? 95 : 144;
      line(6, [radial(32, a - 0.66), radial(r, a), radial(32, a + 0.66)]);
      line(9, [radial(21, a), [...radial(r, a), 0.06]]);
    });
    circle(22);
  },
  fixed,
);
brush(
  "Soundings",
  "8cdfef",
  0.69,
  () => {
    const a = seq(14, () => rnd() * 46 - 23);
    times(4, (i) =>
      line(
        i ? 4 : 8,
        a.map((v, j) => [j * 16 - 112, v * (1 - i * 0.18) + i * 38 - 64]),
      ),
    );
    times(10, () => dot(210 * rnd() - 105, 104 + 30 * rnd(), 5));
  },
  turn,
  4,
);
brush(
  "Citadel",
  "ffb590",
  0.95,
  (v) => {
    for (const x of [-82, 0, 82]) {
      const y = x ? -30 : -83;
      line(7, [
        [x - 34, 85],
        [x - 34, y],
        [x + 34, y],
        [x + 34, 85],
      ]);
      if (v === 1 && x)
        line(6, [
          [x - 34, y],
          [x - 34, y - 24],
          [x - 10, y - 24],
          [x - 10, y],
          [x + 10, y],
          [x + 10, y - 24],
          [x + 34, y - 24],
          [x + 34, y],
        ]);
      else
        line(8, [
          [x - 41, y],
          [x, y - 54],
          [x + 41, y],
        ]);
      line(11, [
        [x, y + 19],
        [x, y + 43],
      ]);
    }
    line(8, [
      [-132, 85],
      [132, 85],
    ]);
    ring(0, 60, 18, 24, 8);
  },
  fixed,
  2,
);
brush(
  "Trade Winds",
  "bbdfff",
  0.64,
  () => {
    times(3, (i) => {
      const y = i * 57 - 60;
      both((s) =>
        wave(7, (t) => [s * t * 55, y + 23 * (1 - cos(t * PI)), 1 - 0.79 * t]),
      );
    });
  },
  fixed,
);
brush(
  "Sea Serpent",
  "85d7c3",
  0.61,
  () => {
    wave(9, (t) => [218 * t - 109, -110 * sin(t * PI) + 57]);
    wave(6, (t) => [122 * t - 61, -55 * sin(t * PI) + 57]);
    times(10, (i) => {
      const a = (PI * (i + 0.5)) / 10;
      petal(105 * cos(a), 57 - 108 * sin(a), -a, 47, 8, 6);
    });
  },
  turn,
);
brush("Pilgrim Road", "ffc1ce", 0.36, () => {
  both((s) =>
    line(5, [
      [-69, 44 * s],
      [69, 44 * s],
    ]),
  );
  line(12, [
    [-30, 0],
    [30, 0],
  ]);
  both((s) => dot(0, 79 * s, 10));
});

import {
  brush,
  turn,
  scatter,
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
  cut,
  rnd,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
brush(
  "Firebird",
  "ffa370",
  0.63,
  () => {
    const shaft = (t) => [100 * t * t - 55, 135 - 253 * t];
    wave(8, (t) => [...shaft(t), 1 - t * 0.97]);
    both((s) =>
      times(33, (i) => {
        const q = 0.08 + i * 0.024,
          [x, y] = shaft(q),
          l = sin(q * PI) ** 0.52 * (50 + 17 * rnd());
        wave(6, (t) => [
          x + s * l * t + 34 * t * t,
          y - 54 * t * t - 9 * t,
          1 - 0.94 * t,
        ]);
      }),
    );
  },
  turn,
  3,
);
brush("Basilisk", "76e3c4", 0.22, () => {
  for (const y of [-92, 0, 92]) {
    const x = y ? 0 : -33;
    for (const r of [43, 29, 14])
      wave(5, (t) => [x + r * sin(PI * t), y + r * cos(PI * t)]);
    dot(x + 4, y, 10);
  }
});
brush("Kraken", "f495bf", 0.27, () => {
  line(23, [
    [-55, 0],
    [55, 0],
  ]);
  both((s) => {
    wave(11, (t) => [95 * t - 48, s * (34 + 15 * sin(PI * t))]);
    ring(0, 86 * s, 34, 31, 10);
    ring(0, 86 * s, 16, 13, 6);
  });
});
brush(
  "Winter Pelt",
  "cee8ff",
  0.15,
  () => {
    times(55, () => {
      const x = rnd() * 115 - 108,
        y = (rnd() - 0.5) * 202,
        k = rnd() * 65 - 32,
        l = 64 + 94 * rnd();
      wave(
        3 + rnd() * 7,
        (t) => [x + l * t, y + 32 * t * t + k * sin(PI * t), 1 - 0.98 * t],
        0.3 + 0.7 * rnd(),
      );
    });
  },
  turn,
  3,
  110,
  0.8,
  0.04,
);
brush("Cicada Glass", "a4f6ef", 0.85, () => {
  both((s) => {
    petal(0, 0, s * 1.04, 155, 44, 7);
    petal(0, 0, s * 1.94, 118, 29, 5);
    for (const a of [1.04, 1.94]) {
      const len = a > 1.2 ? 118 : 155;
      line(4, [[0, 0], radial(len, s * a)]);
      times(8, (i) => {
        const r = 0.1 + i * 0.095;
        both((k) => {
          const h = k * (a > 1.2 ? 28 : 43) * sin(PI * (r + 0.1));
          line(3, [
            radial(r * len, s * a),
            [
              (r + 0.1) * len * cos(a) - h * sin(a),
              s * ((r + 0.1) * len * sin(a) + h * cos(a)),
            ],
          ]);
        });
      });
    }
  });
  line(14, [
    [0, -6],
    [0, 6],
  ]);
});
brush("Ossuary", "ffe4ac", 0.36, () => {
  both((s) => {
    const x = 51 * s;
    line(13, [
      [0, 0],
      [x, 0],
    ]);
    dot(x, 0, 26);
    wave(14, (t) => [24 * s * sin(PI * t), s * (8 + 128 * t), 1 - 0.7 * t]);
    dot(0, s * 132, 18);
  });
  ring(0, 0, 28, 34, 9);
  dot(0, 0, 29, 1, cut);
});
brush(
  "Night Prowler",
  "fab978",
  0.86,
  () => {
    both((s) => {
      dot(s * 23, 43, 81);
      dot(95 * s, -20, 50);
      dot(38 * s, -65, 53);
      for (const [x, y] of [
        [95, -20],
        [38, -65],
      ])
        wave(13, (t) => [s * (x + 8 * t * t), y - 36 - 29 * t, 1 - 0.95 * t]);
    });
    dot(0, 21, 80);
  },
  turn,
);
brush(
  "Abyssal Crown",
  "b5a3ff",
  0.77,
  () => {
    orbit(11, (a) => {
      const l = 62 + 68 * rnd();
      wave(12, (t) => [...radial(l * t, a + 0.8 * t), 1 - 0.9 * t]);
      dot(...radial(l, a + 0.8), 14);
    });
    dot(0, 0, 65);
    circle(21, 7, 1, cut);
  },
  scatter,
  3,
);

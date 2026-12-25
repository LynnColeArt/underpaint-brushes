import {
  brush,
  turn,
  fixed,
  scatter,
  orbit,
  petal,
  polygon,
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
  tau,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
brush(
  "Familiar",
  "ffbf79",
  0.91,
  () => {
    dot(0, 10, 181);
    both((s) => {
      line(37, [
        [76 * s, 6],
        [80 * s, -92],
        [26 * s, -29],
      ]);
      dot(53 * s, -48, 48);
      petal(12 * s, 15, s > 0 ? -0.26 : PI + 0.26, 60, 11, 8);
      ring(s * 43, 7, 22, 14, 12, 1, cut);
      dot(43 * s, 7, 24, 1, cut);
      line(7, [
        [43 * s, -6],
        [43 * s, 20],
      ]);
      times(3, (i) =>
        line(4, [
          [68 * s, 40 + i * 10],
          [142 * s, 23 + i * 27],
        ]),
      );
    });
    dot(0, 48, 13, 1, cut);
  },
  fixed,
);
brush(
  "Foxfire",
  "8afcca",
  0.28,
  () => {
    times(12, () => {
      const x = rnd() * 104 - 52,
        h = 126 + 116 * rnd(),
        k = 20 + 32 * rnd();
      wave(
        6 + 9 * rnd(),
        (t) => [
          x * (1 - t) + k * sin(7 * t + x / 67) + 22 * t,
          122 - h * t,
          0.95 * sin(PI * t) ** 0.6,
        ],
        rnd() * 0.66 + 0.27,
      );
    });
  },
  turn,
  4,
  135,
  0.63,
);
brush(
  "Binding Seal",
  "deb2ff",
  0.97,
  (v) => {
    circle(141, 6);
    circle(105, 5);
    polygon(5 + v * 2, 101, 6, -PI / 2, v + 2);
    orbit(24, (a, i) =>
      i % 3
        ? line(5, [radial(116, a), radial(128, a)])
        : ring(...radial(123, a), 11, 11, 4),
    );
    circle(28);
  },
  fixed,
  3,
);
brush(
  "Divination",
  "a2ceff",
  0.61,
  () => {
    const point = () => [
      (Math.floor(rnd() * 3) - 1) * 60,
      Math.floor(rnd() * 5) * 54 - 108,
    ];
    line(9, [
      [0, 121],
      [0, -121],
    ]);
    times(3, () => {
      const p = point();
      line(8, [[0, 0], p]);
      ring(...p, 15, 15, 6);
    });
    both((s) => dot(0, s * 126, 20));
  },
  fixed,
  6,
);
brush(
  "Lunar Thread",
  "ffe392",
  0.7,
  (v) => {
    dot(0, 0, 164);
    if (v !== 2) dot(42 * (v - 2), 0, 164, 1, cut);
    circle(91, 4);
    orbit(8, (a) => line(5, [radial(106, a), radial(136, a)]), 0);
  },
  fixed,
  5,
);
brush(
  "Incense",
  "d9baff",
  0.095,
  () => {
    times(18, (i) =>
      wave(
        4,
        (t) => [
          86 * sin(6 * t + i * 0.08) + i - 9,
          268 * t - 134,
          Math.max(0.02, sin(t * PI)),
        ],
        0.18,
      ),
    );
  },
  turn,
  1,
  127,
  0.3,
  0.06,
);
brush("Briar Spell", "f08fba", 0.5, () => {
  line(7, [
    [-87, 0],
    [87, 0],
  ]);
  both((s) => {
    wave(8, (t) => [
      s * (60 * cos(7 * t) * (1 - t) - 15),
      s * (67 + 60 * sin(7 * t) * (1 - t)),
      1 - 0.7 * t,
    ]);
    petal(-70 * s, 0, s * 1.52, 103, 18, 7, 11);
    dot(0, 0, 19);
  });
});
brush(
  "Willow Wisp",
  "93f4ff",
  0.81,
  () => {
    both((s) => {
      wave(8, (t) => [s * 17 * sin(PI * t), 147 * t - 74]);
      wave(8, (t) => [147 * t - 74, s * 17 * sin(PI * t)]);
    });
    orbit(
      7,
      (a) => dot(...radial(89 + 49 * rnd(), a), 6 + 12 * rnd()),
      rnd() * tau,
    );
    dot(0, 0, 39);
  },
  scatter,
  3,
);

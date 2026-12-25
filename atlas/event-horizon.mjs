import {
  brush,
  turn,
  fixed,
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
  cut,
  ink,
  rnd,
  tau,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
brush(
  "Light Trap",
  "ffb470",
  1,
  () => {
    for (const r of [70, 78, 94, 110]) circle(r, 4, 1 - (r - 70) / 60);
    for (const h of [16, 25, 34]) ring(0, 0, 144, h, 5, 1, ink, 1);
    dot(0, 0, 131, 1, cut);
    circle(64, 7);
  },
  fixed,
);
brush(
  "Solar Wind",
  "ffa18d",
  0.14,
  () => {
    times(21, () => {
      const y = rnd() * 190 - 95,
        a = 20 + 32 * rnd(),
        f = rnd() * tau;
      wave(
        4,
        (t) => [215 * t - 107, y + a * sin(t * 4 + f), sin(PI * t)],
        0.15 + 0.65 * rnd(),
      );
    });
  },
  turn,
  3,
  123,
  0.45,
  0.04,
);
brush(
  "Andromeda",
  "bbacff",
  0.94,
  () => {
    orbit(3, (a) =>
      times(104, () => {
        const r = rnd() ** 0.7 * 137;
        dot(
          ...radial(r, a + r * 0.035 + 0.45 * (rnd() - 0.5)),
          3 + rnd() * 7,
          0.3 + 0.7 * rnd(),
        );
      }),
    );
    for (let d = 74; d >= 12; d -= 5) dot(0, 0, d, 0.14);
  },
  scatter,
  3,
);
brush(
  "Ion Wake",
  "87ecff",
  0.39,
  () => {
    times(16, () => {
      const y = rnd() * 229 - 114,
        l = 30 + 115 * rnd();
      line(
        5,
        [
          [110 - l * 1.65, y, 0.06],
          [110, y, 1],
        ],
        rnd() * 0.7 + 0.3,
      );
      dot(110, y, 7);
    });
  },
  turn,
  3,
);
brush(
  "Gravity Well",
  "ffdb91",
  0.095,
  () => {
    times(5, (i) =>
      ring(0, 0, 22 + i * 13, 140 - i * 18, 4, 0.83, ink, 0.33 - i * 0.21),
    );
  },
  turn,
  1,
  126,
  0.47,
  0.03,
);
brush(
  "Red Giant",
  "ffa6b6",
  0.76,
  () => {
    times(36, () => {
      const a = tau * rnd();
      petal(...radial(34, a), a, 35 + rnd() * 75, 6, 5, 24);
    });
    dot(0, 0, 92);
    circle(33, 7, 1, cut);
  },
  scatter,
  3,
);
brush(
  "Orbital Debris",
  "9cd3ff",
  0.86,
  () => {
    ring(0, 0, 138, 58, 5);
    ring(0, 0, 115, 42, 3);
    dot(0, 0, 87);
    circle(31, 4, 1, cut);
    orbit(
      5,
      (a) => dot(138 * cos(a), 58 * sin(a), 10 + 20 * rnd()),
      rnd() * tau,
    );
  },
  scatter,
  3,
);
brush(
  "Star Nursery",
  "f7efce",
  0.56,
  () => {
    times(39, (i) => {
      const [x, y] = radial(130 * rnd(), rnd() * tau);
      dot(x, y, 3 + rnd() * 9, rnd() * 0.63 + 0.37);
      if (i % 13 === 0)
        orbit(4, (a) =>
          line(9, [
            [x, y],
            [x + 23 * cos(a), y + 23 * sin(a), 0.02],
          ]),
        );
    });
  },
  scatter,
  4,
);

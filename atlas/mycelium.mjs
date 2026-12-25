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
  both,
  ink,
  rnd,
  tau,
  seq,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
function branch(x, y, a, l, n) {
  const u = x + l * cos(a),
    v = y + l * sin(a);
  line(2 + n * 1.6, [
    [x, y],
    [u, v],
  ]);
  if (n)
    both((s) => branch(u, v, a + s * (0.21 + 0.72 * rnd()), l * 0.68, n - 1));
  else dot(u, v, 6);
}
brush(
  "Hyphae",
  "e5ef9c",
  0.4,
  () => {
    line(8, [
      [-75, 0],
      [75, 0],
    ]);
    both((s) => branch(0, 0, (s * PI) / 2, 48, 5));
  },
  turn,
  4,
);
brush(
  "Chanterelle",
  "ffad62",
  0.73,
  () => {
    const w = 73 + 37 * rnd(),
      k = 40 * rnd() - 20;
    wave(21, (t) => [t * k, 124 - 155 * t, 1 - 0.58 * t]);
    wave(11, (t) => [
      k + w * cos(t * PI),
      -98 + 19 * sin(PI * t) + 10 * cos(t * PI * 5),
    ]);
    times(19, (i) => {
      const x = i / 18;
      wave(4, (t) => [
        k + w * cos(x * PI) * t * t,
        -8 - 90 * t + 19 * t * sin(x * PI) + 10 * t * cos(x * PI * 5),
      ]);
    });
  },
  fixed,
  3,
);
brush(
  "Spore Print",
  "ffc9b0",
  0.82,
  () => {
    const n = 53;
    orbit(n, (a) => {
      const r = 103 + 36 * rnd();
      wave(6, (t) => [
        ...radial(22 + t * (r - 22), a + 0.24 * t * t),
        0.16 + 0.84 * sin(PI * t),
      ]);
    });
    circle(18, 6);
  },
  scatter,
  2,
);
brush(
  "Petri Dish",
  "87e1bd",
  0.49,
  () => {
    times(16, () => {
      const [x, y] = radial(114 * rnd(), rnd() * tau),
        w = 11 + 15 * rnd();
      ring(x, y, w, w * 0.69, 4, 1, ink, rnd() - 0.5);
      dot(x + 4, y, w * 0.59);
    });
  },
  scatter,
  4,
);
brush(
  "Cordyceps",
  "ff8e86",
  0.61,
  () => {
    both((s) =>
      times(6, (i) => {
        const a = (i - 2.5) * 0.45,
          l = rnd() * 60 + 67;
        wave(8, (t) => [
          t * l * sin(a) + 15 * sin(t * PI),
          s * t * l * cos(a),
          1 - t * 0.63,
        ]);
        dot(l * sin(a), s * l * cos(a), 12 + rnd() * 16);
      }),
    );
  },
  turn,
  3,
);
brush("Phloem", "d2ea87", 0.62, () => {
  line(8, [
    [-111, 0],
    [111, 0],
  ]);
  both((s) => {
    petal(-75, 0, -s * 0.83, 177, 45, 7);

    times(9, (i) => {
      const t = (i + 1) / 11,
        h = 43 * sin(t * PI),
        x = -75 + 177 * t * cos(0.83),
        y = 177 * t * sin(0.83);
      both((side) =>
        line(4, [
          [x, -s * y],
          [x + side * h * sin(0.83), -s * (y - side * h * cos(0.83))],
        ]),
      );
    });
    line(5, [
      [-75, 0],
      [44, -130 * s],
    ]);
  });
});
brush(
  "Lichen",
  "a1dfff",
  0.38,
  () => {
    const phases = seq(2, () => rnd() * tau);
    times(6, (i) =>
      wave(
        4,
        (t) => {
          const a = t * tau;
          return radial(
            (127 - i * 18) *
              (1 +
                0.11 * sin(8 * a + phases[0]) +
                0.07 * sin(13 * a + phases[1]) +
                0.03 * sin(34 * a + phases[2])),
            a,
          );
        },
        0.97,
        ink,
        200,
      ),
    );
  },
  scatter,
  3,
);
brush(
  "Fairy Ring",
  "fbb8ed",
  0.91,
  () => {
    orbit(11, (a) => {
      const [x, y] = radial(106, a);
      ring(x, y, 22, 22, 5);
      dot(x, y, 12);
      line(5, [radial(39, a), radial(83, a)]);
    });
    circle(40);
  },
  scatter,
);

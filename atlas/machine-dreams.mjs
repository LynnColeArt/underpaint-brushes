import {
  brush,
  turn,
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
  tau,
  seq,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
function gear(n) {
  line(
    7,
    seq(n * 4, (_, i) => radial(i % 4 < 2 ? 134 : 111, (tau * i) / (n * 4))),
  );
  circle(89, 12);
  circle(38, 13);
  orbit(6, (a) => line(12, [radial(42, a), radial(84, a)]));
  polygon(6, 19);
}
brush("Escapement", "ffe5a2", 0.9, (v) => gear(12 + v * 4), turn, 3);
brush("Motherboard", "8cebd5", 0.62, () => {
  line(6, [
    [-113, 0],
    [113, 0],
  ]);
  both((s) => {
    times(3, (i) => {
      const x = -80 + 44 * i,
        y = 66 + 33 * i;
      line(5, [
        [x * s, 0],
        [s * x, s * (y - 34)],
        [(x + 34) * s, s * y],
        [s * 68, s * y],
      ]);
      ring(81 * s, y * s, 13, 13, 6);
    });
  });
});
brush("Servo", "ff946d", 0.64, () => {
  both((s) => {
    line(11, [
      [-112, s * 26],
      [112, s * 26],
    ]);
    line(8, [
      [s * 65, -47],
      [s * 65, 47],
    ]);
    line(6, [
      [s * 40, -25 * s],
      [s * 40, -73 * s],
      [s * 14, -96 * s],
      [s * 14, -130 * s],
    ]);
  });
  circle(54, 11);
  dot(0, 0, 65);
  dot(0, 0, 25, 1, cut);
});
brush("Patch Bay", "adcfff", 0.39, () => {
  times(5, (i) => {
    const y = (i - 2) * 46;
    line(7, [
      [-72, y],
      [-35, y],
      [0, y + 29],
      [72, y + 29],
    ]);
    dot(0, y + 29, 15);
  });
});
brush("Gyroscope", "f3b2e5", 0.72, () => {
  orbit(3, (a) =>
    wave(7, (t) => [
      138 * cos(tau * t) * cos(a) - 38 * sin(tau * t) * sin(a),
      138 * cos(tau * t) * sin(a) + 38 * sin(tau * t) * cos(a),
    ]),
  );
  circle(94, 4);
  dot(0, 0, 39);
});
brush("Turbine", "87d5f9", 0.95, () => {
  orbit(17, (a) => petal(...radial(35, a), a + 0.58, 109, 9, 9, 14));
  circle(139);
  circle(29, 10);
});
brush("Tesseract", "c8b6ff", 0.88, () => {
  for (const r of [71, 137]) polygon(6, r, 6);
  orbit(6, (a) => line(6, [radial(71, a), radial(137, a)]), PI / 6);
  orbit(3, (a) => line(6, [[0, 0], radial(70, a)]), PI / 6);
});
brush("Braided Steel", "f6c17d", 0.13, () => {
  times(6, (i) => {
    const y = 42 * i - 105;
    for (const h of [0, 6])
      line(6, [
        [-24, y - 16 + h],
        [24, y + 16 + h],
      ]);
  });
});

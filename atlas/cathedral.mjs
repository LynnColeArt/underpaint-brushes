import {
  brush,
  fixed,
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
  tau,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
brush(
  "Lancet",
  "ffc973",
  0.48,
  () => {
    for (const w of [63, 76])
      both((s) => wave(6, (t) => [s * w * (1 - t ** 5), 134 - 267 * t]));
    ring(0, -48, 37, 37, 6);
    both((s) => petal(0, -5, PI / 2 + s * 0.22, 140, 18, 6));
  },
  fixed,
);
brush("Cloister", "a0eee1", 0.57, () => {
  both((s) => {
    line(6, [
      [-100, 88 * s],
      [100, 88 * s],
    ]);
    wave(8, (t) => [192 * t - 96, s * (88 - 80 * sin(t * PI))]);
    ring(0, s * 64, 21, 21, 5);
    dot(91, s * 91, 18);
  });
});
brush("Rose Window", "f990aa", 1, () => {
  circle(141, 7);
  circle(129);
  circle(38, 9);
  circle(22);
  orbit(12, (a) => {
    petal(...radial(35, a), a, 90, 19);
    dot(...radial(117, a + PI / 12), 13);
  });
  polygon(6, 20);
});
brush("Vespers", "95d0ff", 0.48, () => {
  both((s) => {
    petal(0, 0, (PI / 2) * s, 129, 52, 8);
    petal(0, 0, (PI / 2) * s, 99, 26, 4);
    line(5, [
      [0, 0],
      [0, 125 * s],
    ]);
  });
  polygon(4, 75, 7);
});
brush("Wrought Iron", "f9c4a3", 0.63, () => {
  line(9, [
    [-110, 0],
    [110, 0],
  ]);
  both((s) => {
    wave(8, (t) => {
      const a = PI * 0.5 + tau * t * 1.38,
        r = 70 - 63 * t;
      return [s * r * cos(a), s * (r * sin(a) - 70), 1 - 0.56 * t];
    });
    dot(0, s * 68, 18);
    petal(s * 93, 0, s * -1.72, 100, 12, 5);
  });
});
brush("Illuminator", "d2e483", 0.56, () => {
  wave(7, (t) => [196 * t - 98, 32 * sin(tau * t)]);
  both((s) => {
    times(3, (i) =>
      petal(0, 0, -s * (0.7 + i * 0.48), 121 - 16 * i, 13, 8, 18),
    );
    dot(69 * s, -90 * s, 16);
  });
});
brush("Reliquary", "c3acff", 0.99, () => {
  polygon(8, 136, 7);
  polygon(8, 119, 4);
  polygon(8, 104, 4, 0, 3);
  orbit(8, (a) => {
    ring(...radial(55, a), 20, 20, 5);
    dot(...radial(114, a), 15);
  });
  polygon(4, 32, 8);
});
brush(
  "Fleur Royale",
  "ffd683",
  0.72,
  () => {
    petal(0, 36, -PI / 2, 176, 25, 12);
    line(16, [
      [-47, 38],
      [47, 38],
    ]);
    both((s) => {
      wave(16, (t) => [
        s * (24 + 84 * sin(PI * t)),
        50 - 96 * sin(PI * t) + 32 * t * t,
        1 - t * 0.72,
      ]);
      petal(0, 39, PI / 2 + s * 0.59, 88, 11, 9);
    });
    dot(0, 113, 18);
  },
  fixed,
);

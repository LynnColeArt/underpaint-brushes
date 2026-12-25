import {
  brush,
  turn,
  scatter,
  orbit,
  polygon,
  line,
  radial,
  times,
  both,
  rnd,
  tau,
  seq,
} from "./ink.mjs";
const { PI, sin, cos } = Math;
function crack(a, b, k) {
  if (!k) return [a, b];
  const [x, y] = a,
    [u, v] = b,
    f = 0.46 * (rnd() - 0.5);
  const m = [(x + u) / 2 + f * (v - y), (y + v) / 2 + f * (x - u)];
  return [...crack(a, m, k - 1).slice(0, -1), ...crack(m, b, k - 1)];
}
brush(
  "Fulgurite",
  "a9e6ff",
  0.68,
  () => {
    const spine = crack([-120, 0], [120, 0], 5);
    line(9, spine);
    times(7, (i) => {
      const p = spine[4 + i * 4];
      line(4, crack(p, [p[0] + 45, (i % 2 ? -1 : 1) * (70 + 68 * rnd())], 4));
    });
  },
  turn,
  5,
);
brush(
  "Impact",
  "ffd3b0",
  0.95,
  () => {
    const rays = seq(12, (t) => t * tau + 0.23 * rnd()).slice(0, 12);
    rays.forEach((a, i) => {
      const b = rays[(i + 1) % 12];
      line(5, crack([0, 0], radial(103 + 40 * rnd(), a), 3));
      times(3, (j) => {
        if (rnd() < 0.75)
          line(3, [radial(32 + j * 31, a), radial(22 + j * 34, b)]);
      });
    });
  },
  scatter,
  3,
);
brush(
  "Obsidian",
  "d9a4ff",
  0.46,
  () => {
    times(11, () => {
      const a = rnd() * tau,
        r = 31 + rnd() * 103,
        w = 0.09 + 0.45 * rnd();
      const p = radial(r, a),
        q = radial(r * 0.5, a + w),
        s = radial(15, a - 0.2);
      line(6, [p, q, s, p]);
      line(4, [p, radial(r * 0.5, a + w * 0.55), s]);
    });
  },
  scatter,
  4,
);
brush(
  "Fault Line",
  "ff9c78",
  0.54,
  () => {
    const p = crack([-95, 0], [95, 0], 4);
    both((s) => {
      line(
        8,
        p.map(([x, y]) => [x, y + 20 * s]),
      );
      times(8, (i) => {
        const [x, y] = p[i * 2];
        line(5, [
          [x, y + s * 21],
          [x + 19, y + s * (36 + 70 * rnd()), 0.1],
        ]);
      });
    });
  },
  turn,
  4,
);
brush(
  "Snow Alchemy",
  "9adaff",
  0.98,
  (v) => {
    orbit(6, (a) => {
      line(8, [[0, 0], radial(141, a)]);
      times(3, (i) => {
        const r = 41 + i * 27;
        both((s) =>
          line(6, [radial(r, a), radial(r + 29, a + s * (0.39 + v * 0.06))]),
        );
      });
    });
    polygon(6, 39, 6, 0);
  },
  scatter,
  3,
);
brush(
  "Scree",
  "ffd395",
  0.38,
  () => {
    times(35, () => {
      const x = 213 * rnd() - 106,
        y = 252 * rnd() - 126,
        r = 5 + 14 * rnd(),
        a = rnd() * tau;
      const p = seq(3, (t) => [
        x + r * cos(a + t * tau),
        y + r * sin(a + t * tau),
      ]);
      line(4, p, rnd() * 0.7 + 0.3);
    });
  },
  turn,
  3,
);
brush(
  "Geode",
  "baf5c2",
  0.78,
  () => {
    const points = seq(11, (t) => radial(90 + 56 * rnd(), t * tau));
    points[11] = points[0];
    times(7, (i) =>
      line(
        i === 1 ? 11 : 4,
        points.map(([x, y]) => [x * (1 - i * 0.13), y * (1 - i * 0.13)]),
      ),
    );
  },
  scatter,
  3,
);
brush(
  "Aftershock",
  "ff8cba",
  0.56,
  () => {
    const pts = seq(20, (t, i) => [
      t * 196 - 98,
      (i % 2 ? 1 : -1) * sin(PI * t) ** 3 * (52 + 86 * rnd()),
    ]);
    line(6, pts);
    both((s) =>
      line(
        3,
        pts.map(([x, y]) => [x, y * 0.43 + s * 21]),
      ),
    );
  },
  turn,
  4,
);

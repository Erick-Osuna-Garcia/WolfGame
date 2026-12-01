import { withRim } from "./PixelSprite";

type Span = [number, number];

function fromSpans(width: number, rows: Span[][]) {
  return rows.map((spans) =>
    Array.from({ length: width }, (_, x) => (spans.some(([from, to]) => x >= from && x <= to) ? "#" : ".")).join(""),
  );
}

const WOLF_LEGS_FROM_ROW = 21;
const WOLF_EYE = { x: 19, y: 5 };

export const WOLF = withRim(
  fromSpans(30, [
    [[26, 26]],
    [[25, 26]],
    [[16, 16], [24, 26]],
    [[16, 17], [23, 25]],
    [[15, 18], [22, 25]],
    [[15, 25]],
    [[15, 24], [27, 28]],
    [[14, 26]],
    [[14, 24]],
    [[13, 22]],
    [[13, 21]],
    [[12, 21]],
    [[12, 22]],
    [[11, 23]],
    [[11, 22]],
    [[10, 23]],
    [[10, 22]],
    [[9, 23]],
    [[8, 22]],
    [[1, 2], [7, 22]],
    [[0, 2], [6, 22]],
    [[0, 3], [5, 15], [18, 22]],
    [[0, 3], [5, 15], [18, 19], [21, 22]],
    [[0, 3], [5, 15], [18, 19], [21, 22]],
    [[1, 15], [18, 19], [21, 22]],
    [[1, 15], [18, 19], [21, 22]],
    [[2, 15], [18, 19], [21, 22]],
    [[3, 16], [18, 19], [21, 22]],
    [[4, 15], [17, 19], [21, 23]],
    [[5, 15], [17, 19], [21, 23]],
  ]),
  "#",
  "+",
  ["right"],
).map((row, y) => {
  if (y >= WOLF_LEGS_FROM_ROW) return row.split("+").join("#");
  if (y === WOLF_EYE.y) return row.slice(0, WOLF_EYE.x) + "e" + row.slice(WOLF_EYE.x + 1);
  return row;
});

export const ROCK = withRim(
  Array.from({ length: 14 }, (_, y) => {
    const left = y < 4 ? 8 - 2 * y : 0;
    const right = y < 3 ? 29 + 2 * y : 35;
    return Array.from({ length: 36 }, (_, x) => {
      if (x < left || x > right) return ".";
      return y > 1 && (x * 7 + y * 13) % 17 === 0 ? "d" : "r";
    }).join("");
  }),
  "r",
  "R",
  ["top"],
);

const MOON_RADIUS = 11;
const MOON_CRATERS = new Set(["8,7", "9,7", "8,8", "15,10", "16,10", "15,11", "16,11", "10,15", "11,15", "6,12", "13,4"]);

export const MOON = Array.from({ length: MOON_RADIUS * 2 + 5 }, (_, row) =>
  Array.from({ length: MOON_RADIUS * 2 + 5 }, (_, col) => {
    const x = col - 2;
    const y = row - 2;
    const distance = Math.hypot(x - MOON_RADIUS, y - MOON_RADIUS);
    if (distance > MOON_RADIUS + 2.3) return ".";
    if (distance > MOON_RADIUS + 0.4) return "g";
    if (MOON_CRATERS.has(`${x},${y}`)) return "c";
    return Math.hypot(x - MOON_RADIUS - 4, y - MOON_RADIUS + 4) > MOON_RADIUS + 1 ? "s" : "m";
  }).join(""),
);

export const CLOUD = withRim(
  [
    "........cccc..........",
    "......cccccccc..ccc...",
    "...cccccccccccccccccc.",
    "cccccccccccccccccccccc",
    "..cccccccccccccccccc..",
  ],
  "c",
  "+",
);

export const PINE = [
  "....t....",
  "....t....",
  "...ttt...",
  "..ttttt..",
  "...ttt...",
  "..ttttt..",
  ".ttttttt.",
  "..ttttt..",
  ".ttttttt.",
  "ttttttttt",
  "....t....",
];

export const TALL_PINE = [
  ".....t.....",
  ".....t.....",
  "....ttt....",
  "...ttttt...",
  "....ttt....",
  "...ttttt...",
  "..ttttttt..",
  "...ttttt...",
  "..ttttttt..",
  ".ttttttttt.",
  "..ttttttt..",
  ".ttttttttt.",
  "ttttttttttt",
  ".....t.....",
  ".....t.....",
  ".....t.....",
];

export const HOUSE = [
  "......hh......",
  ".....hhhh.....",
  "....hhhhhh....",
  "...hhhhhhhh...",
  "..hhhhhhhhhh..",
  ".hhhhhhhhhhhh.",
  "hhhhhhhhhhhhhh",
  "..wwwwwwwwww..",
  "..ww**ww**ww..",
  "..ww**ww**ww..",
  "..wwwwwwwwww..",
  "..wwwwwwwwww..",
];

export const FENCE = [
  "f...f...f...f...f...f...f...f...f...f",
  "fffffffffffffffffffffffffffffffffffff",
  "f...f...f...f...f...f...f...f...f...f",
  "fffffffffffffffffffffffffffffffffffff",
  "f...f...f...f...f...f...f...f...f...f",
];

export const CLAWS = [
  "k..k..k.....",
  ".k..k..k....",
  "..k..k..k...",
  "...k..k..k..",
  "....k..k..k.",
  ".....k..k..k",
];

export const CALENDAR_ICON = [
  "..p.....p..",
  ".ppppppppp.",
  ".ppppppppp.",
  ".p.......p.",
  ".p.p.p.p.p.",
  ".p.......p.",
  ".p.p.p.p.p.",
  ".p.......p.",
  ".ppppppppp.",
];

export const PIN_ICON = [
  "...ppppp...",
  "..ppppppp..",
  ".ppp...ppp.",
  ".pp.....pp.",
  ".pp.....pp.",
  ".ppp...ppp.",
  "..ppppppp..",
  "...ppppp...",
  "....ppp....",
  ".....p.....",
];

export const CLOCK_ICON = [
  "...ppppp...",
  "..p.....p..",
  ".p...p...p.",
  "p....p....p",
  "p....p....p",
  "p....ppp..p",
  "p.........p",
  "p.........p",
  ".p.......p.",
  "..p.....p..",
  "...ppppp...",
];

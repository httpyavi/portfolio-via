// Pixel Via: hand-placed layers, each outlined, 32 x 44. Original character.
export type Pose =
  | "idle" | "wave" | "wave2" | "hop" | "walk1" | "walk2" | "walk3" | "walk4"
  | "sit" | "point" | "examine" | "popcorn";
export type Face = { blink?: boolean; look?: -1 | 0 | 1 };

export const VIA_W = 32;
export const VIA_H = 44;

export const PALETTE: Record<string, string> = {
  K: "#2a1620", H: "#2d1a1d", h: "#54332f", D: "#1d1014", s: "#dda274", S: "#bd7d55", c: "#e98a7c",
  w: "#ffffff", e: "#2a1620", g: "#96685c", m: "#8c2f3c", Y: "#ffcf3a", y: "#e39a1f", p: "#46557e",
  P: "#313b5c", o: "#fbf4e6", O: "#c9bcae", b: "#8a5330", u: "#6fb7d6", r: "#d8503f",
};

type Grid = (string | null)[][];
const flip = (rows: string[]) => rows.map((r) => [...r].reverse().join(""));
const rep = (row: string, n: number) => Array<string>(Math.max(0, n)).fill(row);

function stamp(cv: Grid, rows: string[], x: number, y: number, outline = true) {
  const px: [number, number, string][] = [];
  rows.forEach((r, j) => [...r].forEach((c, i) => c !== "." && px.push([x + i, y + j, c])));
  if (outline) {
    const own = new Set(px.map(([a, b]) => `${a},${b}`));
    for (const [a, b] of px)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = a + dx, Y = b + dy;
        if (!own.has(`${X},${Y}`) && cv[Y] && X >= 0 && X < VIA_W) cv[Y][X] = "K";
      }
  }
  for (const [a, b, c] of px) if (cv[b] && a >= 0 && a < VIA_W) cv[b][a] = c;
}

const hairBack = [
  "......HHHHHHHH......", "...HHHHHHHHHHHHHH...", "..HHHHHHHHHHHHHHHH..", ".HHHHHHHHHHHHHHHHHH.", ".HHHHHHHHHHHHHHHHHH.",
  ...rep("HHHHHHHHHHHHHHHHHHHH", 13),
  ...rep("HHHHHHH......HHHHHHH", 8),
  ".HHHHH........HHHHH.",
];
const face = [
  "....ssssssss....", "..ssssssssssss..", ".ssssssssssssss.",
  ...rep("ssssssssssssssss", 6),
  ".ssssssssssssss.", "..ssssssssssss..", "....SSSSSSSS....",
];
const fringe = [
  ".......HHHHHHHH.......", "....HHHhhhHHhhhHHH....", "..HHHhhhhhDDhhhhhHHH..", ".HHHhhHHHHDDHHHHhhHHH.",
  ".HHhHHHHHD..DHHHHHhHH.", "HHHHHHHD......DHHHHHHH", "HHHHHD..........DHHHHH", "HHHHD............DHHHH",
  ...rep("HHHH..............HHHH", 7),
  ".HHH..............HHH.", ".HHHD............DHHH.",
];
const hoodie = [
  "....yYYYYYYy....", "..YYYyyyyyyYYY..", ".YYYYYwYYwYYYYY.", ".YYYYYwYYwYYYYY.", ".YYYYYwYYwYYYYY.",
  ".YYYYYYYYYYYYYY.", ".YYYyyyyyyyyYYY.", ".YYYyYYYYYYyYYY.", ".yyyyyyyyyyyyyy.",
];
const lock = ["HH.", "HHh", "HHh", "HHh", "HHh", "HHh", "HHh", ".HH", ".HH", "..H"];
const arm = [".YY", "YYY", "YYY", "YYY", "YYy", "yyy", "sss", ".s."];

export function drawVia(pose: Pose = "idle", { blink = false, look = 0 }: Face = {}): Grid {
  const cv: Grid = Array.from({ length: VIA_H }, () => Array<string | null>(VIA_W).fill(null));
  const walk = ({ walk1: [0, -2, 0], walk2: [0, 0, -1], walk3: [-2, 0, 0], walk4: [0, 0, -1] } as Partial<Record<Pose, number[]>>)[pose];
  const sit = pose === "sit", hop = pose === "hop";
  const by = (sit ? 5 : 0) + (walk ? walk[2] : hop ? -3 : 0);
  const dy = by + 3;

  stamp(cv, hairBack, 6, 3 + dy);
  if (sit) {
    stamp(cv, ["pppppppppppp", "pppppppppppp", "PPPP....PPPP"], 10, 38);
    stamp(cv, [".ooo", "oooo", "OOOO"], 9, 40);
    stamp(cv, ["ooo.", "oooo", "OOOO"], 19, 40);
  } else {
    const lift = walk ? [walk[0], walk[1]] : hop ? [-1, -1] : [0, 0];
    const floor = walk ? walk[2] : hop ? -3 : 0;
    [11, 17].forEach((x, side) => {
      const n = Math.max(1, 4 + lift[side]);
      stamp(cv, rep("pppP", n), x, 36 + floor);
      stamp(cv, side ? ["oooo.", "ooooo", "OOOOO"] : [".oooo", "ooooo", "OOOOO"], side ? x : x - 1, 36 + floor + n);
    });
  }
  stamp(cv, hoodie, 8, 26 + by);
  stamp(cv, lock, 7, 19 + dy, false);
  stamp(cv, flip(lock), 22, 19 + dy, false);
  const waving = pose === "wave" || pose === "wave2";
  if (!hop) {
    if (!waving) stamp(cv, flip(arm), pose === "point" ? 24 : 23, 27 + by - (pose === "walk1" ? 1 : 0));
    if (pose !== "popcorn") stamp(cv, arm, 6, 27 + by - (pose === "walk3" ? 1 : 0));
  }
  stamp(cv, face, 8, 11 + dy);
  stamp(cv, fringe, 5, 3 + dy, false);
  const F = (x: number, y: number, c: string) => { if (cv[y + dy]) cv[y + dy][x] = c; };
  for (let y = 6; y < 24; y++)
    for (let x = 8; x < 24; x++) if (cv[y + dy]?.[x] === "s" && cv[y + dy - 1]?.[x] === "H") F(x, y, "S");

  for (const x0 of [9, 17]) {
    for (let i = 1; i < 5; i++) { F(x0 + i, 16, "g"); F(x0 + i, 20, "g"); }
    for (let y = 17; y < 20; y++) { F(x0, y, "g"); F(x0 + 5, y, "g"); }
  }
  F(15, 17, "g"); F(16, 17, "g");

  const happy = hop || pose === "wave2";
  const turn = pose === "point" || pose === "examine" ? 1 : look;
  for (const ex of [11, 19]) {
    const x = ex + turn;
    if (blink) { F(x, 18, "e"); F(x + 1, 18, "e"); }
    else if (happy) { F(x, 17, "e"); F(x + 1, 17, "e"); F(x - 1, 18, "e"); F(x + 2, 18, "e"); }
    else { for (let y = 17; y < 20; y++) { F(x, y, "e"); F(x + 1, y, "e"); } F(x, 17, "w"); }
  }
  for (const [x, y] of [[11, 14], [12, 14], [19, 14], [20, 14], [10, 15], [21, 15]]) F(x, y, "D");
  for (const x of [9, 10, 21, 22]) F(x, 21, "c");
  F(14, 21, "K"); F(15, 21, "w"); F(16, 21, "w"); F(17, 21, "K"); F(15, 22, "m"); F(16, 22, "m");

  if (waving) {
    stamp(cv, [".YY.", ".YYy", ".YYy", "YYY.", "YYY.", "YY.."], 24, 22 + by);
    stamp(cv, [".s.s", "ssss", "ssss", ".ss."], pose === "wave2" ? 26 : 25, 18 + by);
  }
  if (hop) {
    stamp(cv, ["YY...", "YYY..", ".YYY.", "..YYY", "...YY"], 4, 24 + by);
    stamp(cv, ["...YY", "..YYY", ".YYY.", "YYY..", "YY..."], 23, 24 + by);
    stamp(cv, ["ss.", "sss", ".ss"], 3, 21 + by);
    stamp(cv, [".ss", "sss", "ss."], 26, 21 + by);
  }
  if (pose === "point") stamp(cv, ["YYYYs", "YYYsss", "yy...."], 24, 28 + by);
  if (pose === "examine") {
    stamp(cv, [".bbbb.", "bwwuub", "bwuuub", "buuuub", "buuuub", ".bbbb.", "....bb", ".....bb"], 22, 18 + by);
    stamp(cv, [".YY", "YYY", "YY."], 24, 26 + by);
    stamp(cv, ["ss", "ss"], 27, 25 + by);
  }
  if (pose === "popcorn") {
    stamp(cv, [".Y.Y.Y.", "YwYYYwY", "rwrwrwr", "rwrwrwr", "rwrwrwr", ".rwrwr."], 4, 26 + by);
    stamp(cv, ["ss", "ss"], 10, 30 + by);
  }
  return cv;
}

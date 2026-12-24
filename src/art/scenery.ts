// Original pixel scenery. Painted once per canvas at 1x, then scaled up in whole pixels.
import { PALETTES, type Palette, type Time } from "./palette";

const INK = "#2a1a24";

/** Scenery is split into layers so the parts that sway can move on their own. */
export type Part = "base" | "leaves" | "bloomA" | "bloomB";

export function painter(ctx: CanvasRenderingContext2D, w: number, h: number, time: Time, part: Part = "base") {
  const P: Palette = PALETTES[time];
  // position-based noise, so the same spot always textures the same way
  const hash = (x: number, y: number, s = 0) => {
    let n = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s, 982451653)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  let last = "";
  const layer = { on: part === "base" };
  const R = (x: number, y: number, cw: number, ch: number, f: string) => {
    if (!layer.on) return;
    if (f !== last) ctx.fillStyle = last = f; // parsing a color per pixel is the slow part
    ctx.fillRect(Math.round(x), Math.round(y), cw, ch);
  };
  const dot = (x: number, y: number, f: string) => R(x, y, 1, 1, f);
  return { w, h, time, part, layer, P, hash, R, dot };
}
export type Paint = ReturnType<typeof painter>;

// ---------- building blocks ----------

/** A canopy of overlapping leaf clumps, lit from the upper left. */
function foliage(g: Paint, blobs: [number, number, number][], seed: number) {
  const { P, hash, dot } = g;
  const x0 = Math.floor(Math.min(...blobs.map(([x, , r]) => x - r))) - 2;
  const x1 = Math.ceil(Math.max(...blobs.map(([x, , r]) => x + r))) + 2;
  const y0 = Math.floor(Math.min(...blobs.map(([, y, r]) => y - r))) - 2;
  const y1 = Math.ceil(Math.max(...blobs.map(([, y, r]) => y + r))) + 2;
  const owner = (x: number, y: number) => {
    const edge = (hash(x >> 1, y >> 1, seed) - 0.5) * 3;
    for (let i = blobs.length - 1; i >= 0; i--) {
      const [cx, cy, r] = blobs[i];
      if ((x - cx) ** 2 + ((y - cy) * 1.12) ** 2 <= (r + edge) ** 2) return i;
    }
    return -1;
  };
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const i = owner(x, y);
      if (i < 0) continue;
      if (owner(x - 1, y) < 0 || owner(x + 1, y) < 0 || owner(x, y - 1) < 0 || owner(x, y + 1) < 0) {
        dot(x, y, P.leaf[0]);
        continue;
      }
      const [cx, cy, r] = blobs[i];
      // clusters of 3x2 pixels read as leaves instead of noise
      const lx = (x + ((y >> 1) & 1)) >> 1, ly = y >> 1;
      const light = (-(x - cx) * 0.6 - (y - cy)) / r + (hash(lx, ly, seed + 1) - 0.5) * 0.85;
      dot(x, y, P.leaf[light > 0.82 ? 4 : light > 0.3 ? 3 : light > -0.35 ? 2 : 1]);
    }
}

function tree(g: Paint, x: number, base: number, r: number, seed = 1) {
  const { P, R, hash, dot } = g;
  const tw = Math.max(3, Math.round(r * 0.34)), th = Math.round(r * 1.05);
  const was = g.layer.on;
  g.layer.on = g.part === "base";
  for (let i = -3; i <= tw + 2; i++) dot(x - tw / 2 + i, base, P.grass[2]);
  R(x - tw / 2 - 1, base - th, tw + 2, th, P.leaf[0]);
  R(x - tw / 2, base - th, tw, th, P.trunk[0]);
  R(x + tw / 2 - Math.ceil(tw / 3), base - th, Math.ceil(tw / 3), th, P.trunk[1]);
  for (let i = 0; i < th; i++) if (hash(x, i, seed) > 0.72) R(x - tw / 2 + 1, base - th + i, 1, 2, P.trunk[1]);
  R(x - tw / 2 - 2, base - 2, 2, 2, P.trunk[1]);
  R(x + tw / 2, base - 2, 2, 2, P.trunk[1]);
  g.layer.on = g.part === "leaves";
  if (g.layer.on) foliage(g, [
    [x - r * 0.72, base - th - r * 0.28, r * 0.68],
    [x + r * 0.74, base - th - r * 0.34, r * 0.66],
    [x, base - th - r * 1.3, r * 0.74],
    [x, base - th - r * 0.56, r * 0.86],
    [x - r * 0.46, base - th - r * 0.92, r * 0.54],
  ], seed);
  g.layer.on = was;
}

function bush(g: Paint, x: number, base: number, r: number, seed = 3) {
  foliage(g, [[x - r * 0.8, base - r * 0.45, r * 0.6], [x + r * 0.8, base - r * 0.45, r * 0.6], [x, base - r * 0.7, r * 0.8]], seed);
}

function pine(g: Paint, x: number, base: number, size: number, dim = false) {
  const { P, R, dot, hash } = g;
  R(x - 1, base - 3, 2, 3, P.trunk[1]);
  for (let i = 0; i < size; i++) {
    const half = Math.floor((i % Math.max(4, Math.round(size / 4))) * 0.8 + i * 0.22) + 1;
    const y = base - size - 2 + i;
    for (let dx = -half; dx <= half; dx++) {
      const n = hash(x + dx, y, 9);
      let c = dx < -half * 0.25 ? P.leaf[n > 0.55 ? 3 : 2] : P.leaf[n > 0.75 ? 2 : 1];
      if (Math.abs(dx) === half) c = P.leaf[dim ? 1 : 0];
      dot(x + dx, y, c);
    }
  }
}

/** A mountain range: each peak has a lit face, a shaded face, gullies and haze at its feet. */
function range(g: Paint, peaks: [number, number, number][], haze: number, seed: number) {
  const { w, h, P, hash, dot } = g;
  for (let x = 0; x < w; x++) {
    let top = h, best = peaks[0];
    for (const p of peaks) {
      const [px, py, slope] = p;
      const y = py + Math.abs(x - px) ** 0.94 * slope + Math.sin(x / 7 + px) * 1.6 + hash(x >> 2, 0, seed) * 2;
      if (y < top) [top, best] = [y, p];
    }
    for (let y = Math.round(top); y < h; y++) {
      const [px, py] = best;
      const depth = y - py;
      const fold = x - px - depth * 0.28 - Math.sin(y / 6 + px) * 3;
      let c = fold > 0 ? P.peak[1] : P.peak[0];
      const gully = (((x - px + depth * 0.7) % 29) + 29) % 29;
      if (gully < 3 && depth > 9 && hash(x >> 1, y >> 1, seed) > 0.35) c = P.peak[1];
      const mist = (y - haze) / 30;
      if (mist > 0 && hash(x, y, seed + 4) < mist && (x + y) % 2 === 0) c = P.peak[2];
      if (mist > 1) c = P.peak[2];
      dot(x, y, c);
    }
  }
}

function hill(g: Paint, base: number, amp: number, len: number, phase: number, seed: number) {
  const { w, h, P, hash, dot, R } = g;
  for (let x = 0; x < w; x++) {
    const top = Math.round(base - amp * Math.sin(x / len + phase) - amp * 0.4 * Math.sin(x / (len * 0.39) + phase * 2));
    R(x, top, 1, h - top, P.hill[0]);
    R(x, top, 1, 2, P.hill[1]);
    for (let y = top + 3; y < h; y += 1) {
      const n = hash(x >> 1, y, seed);
      if (n > 0.93) dot(x, y, P.hill[1]);
      else if (n < 0.05 + (y - top) * 0.004) dot(x, y, P.hill[2]);
    }
  }
}

const hillTop = (base: number, amp: number, len: number, phase: number, x: number) =>
  Math.round(base - amp * Math.sin(x / len + phase) - amp * 0.4 * Math.sin(x / (len * 0.39) + phase * 2));

function meadow(g: Paint, top: (x: number) => number, seed: number) {
  const { w, h, P, hash, dot, R } = g;
  for (let x = 0; x < w; x++) {
    const y0 = top(x);
    R(x, y0, 1, h - y0, P.grass[0]);
    R(x, y0, 1, 2, P.grass[1]);
    for (let y = y0 + 2; y < h; y++) {
      // soft patches of light and shade across the field
      const patch = Math.sin(x / 23 + y / 9 + seed) + Math.sin(x / 11 - y / 6);
      const n = hash(x, y, seed);
      if (patch > 1.1 && n > 0.45) dot(x, y, P.grass[1]);
      else if (patch < -1.2 && n > 0.45) dot(x, y, P.grass[2]);
    }
  }
  for (let i = 0; i < w * 1.3; i++) {
    const x = Math.floor(hash(i, 1, seed) * w);
    const y = Math.floor(top(x) + 4 + hash(i, 2, seed) * (h - top(x) - 6));
    const c = hash(i, 3, seed) > 0.5 ? P.grass[2] : P.grass[1];
    R(x, y, 1, 3, c);
    R(x - 2, y + 1, 1, 2, c);
    R(x + 2, y + 1, 1, 2, c);
    dot(x - 1, y + 2, c);
    dot(x + 1, y + 2, c);
  }
}

function flowers(g: Paint, cx: number, cy: number, n: number, seed: number) {
  const { P, hash, R, dot } = g;
  const color = P.bloom[Math.floor(hash(cx, cy, seed) * P.bloom.length)];
  const was = g.layer.on;
  g.layer.on = g.part === (hash(cx, cy, 77) > 0.5 ? "bloomA" : "bloomB");
  for (let i = 0; i < n; i++) {
    const x = Math.round(cx + (hash(i, 1, seed) - 0.5) * 24);
    const y = Math.round(cy + (hash(i, 2, seed) - 0.5) * 9);
    R(x, y + 1, 1, 3, P.leaf[1]);
    dot(x - 1, y + 2, P.leaf[3]);
    R(x - 1, y, 3, 1, color);
    R(x, y - 1, 1, 3, color);
    dot(x, y, "#ffe9a0");
  }
  g.layer.on = was;
}

/** A path that winds from (x0, y0) toward the viewer. */
function path(g: Paint, pts: [number, number][], from: number, to: number) {
  const { P, hash, R, dot } = g;
  const at = (t: number, i: 0 | 1) => {
    const u = 1 - t;
    return u * u * u * pts[0][i] + 3 * u * u * t * pts[1][i] + 3 * u * t * t * pts[2][i] + t * t * t * pts[3][i];
  };
  for (const [grow, color] of [[3, P.grass[2]], [1.5, P.path[1]], [0, P.path[0]]] as const)
    for (let s = 0; s <= 260; s++) {
      const t = s / 260, width = from + (to - from) * t * t + grow * 2;
      R(at(t, 0) - width / 2, at(t, 1), Math.round(width), 2, color);
    }
  for (let i = 0; i < 190; i++) {
    const t = hash(i, 7), width = from + (to - from) * t * t;
    const x = at(t, 0) + (hash(i, 8) - 0.5) * width * 0.8, y = at(t, 1);
    if (hash(i, 9) > 0.5) R(x, y, 2, 1, P.path[2]);
    else dot(x, y, P.path[1]);
  }
}

/** The cottage: shingled roof, plank walls, stone footing and windows that glow after dark. */
function cottage(g: Paint, x: number, base: number) {
  const { P, R, dot, hash } = g;
  const W = 62, wall = 30, eave = base - wall;
  for (let i = 0; i < W + 14; i++) if (hash(i, base) > 0.2) dot(x - 6 + i, base + 1, P.grass[2]);
  // chimney
  R(x + 43, eave - 31, 10, 20, INK);
  R(x + 44, eave - 30, 8, 19, "#9a8b90");
  for (let y = 0; y < 18; y += 4) for (let i = (y / 4) % 2 ? 0 : 3; i < 8; i += 5) R(x + 44 + i, eave - 30 + y, 1, 4, "#6f636c");
  R(x + 42, eave - 33, 12, 3, INK);
  // walls
  R(x - 1, eave, W + 2, wall + 1, INK);
  R(x, eave, W, wall, P.wall[0]);
  for (let y = eave + 4; y < base - 5; y += 5) {
    R(x, y, W, 1, P.wall[1]);
    for (let i = 0; i < W; i += 1) if (hash(i, y) > 0.9) R(x + i, y - 2, 2, 1, P.wall[1]);
  }
  R(x, eave, W, 4, P.wall[1]);
  R(x, eave + 4, 2, wall - 4, P.wall[2]);
  R(x + W - 3, eave, 3, wall, P.wall[1]);
  // stone footing
  R(x, base - 5, W, 5, "#8b7f86");
  for (let i = 0; i < W; i += 7) {
    R(x + i, base - 5, 1, 3, "#5f545e");
    R(x + i + 3, base - 2, 1, 2, "#5f545e");
  }
  R(x, base - 3, W, 1, "#5f545e");
  // roof, row by row, widening toward the eave
  const rise = 30;
  for (let i = 0; i <= rise; i++) {
    const half = Math.round(6 + i * ((W / 2 + 3) / rise));
    const y = eave - rise + i - 1, mid = x + W / 2;
    R(mid - half - 1, y, half * 2 + 2, 1, INK);
    const row = Math.floor(i / 5);
    R(mid - half, y, half * 2, 1, i % 5 === 4 ? P.roof[2] : P.roof[0]);
    if (i % 5 !== 4)
      for (let sx = -half; sx < half - 1; sx++) {
        const k = (((sx + row * 3) % 7) + 7) % 7;
        if (k === 0) dot(mid + sx, y, P.roof[2]);
        else if (i % 5 === 0 && sx < half * 0.2) dot(mid + sx, y, P.roof[1]);
      }
  }
  R(x + W / 2 - 8, eave - rise - 3, 16, 3, INK);
  R(x + W / 2 - 7, eave - rise - 2, 14, 2, P.roof[1]);
  R(x - 5, eave - 1, W + 10, 3, INK);
  R(x - 4, eave, W + 8, 1, P.roof[1]);
  // door
  const dx = x + W / 2 - 7;
  R(dx - 1, base - 22, 16, 22, INK);
  R(dx, base - 21, 14, 21, "#8a5332");
  R(dx + 4, base - 21, 1, 21, "#6a3c24");
  R(dx + 9, base - 21, 1, 21, "#6a3c24");
  R(dx + 1, base - 21, 12, 2, "#a96c42");
  R(dx + 10, base - 11, 2, 2, "#ffd23f");
  R(dx - 3, base, 20, 3, "#8b7f86");
  // windows with shutters and flower boxes
  for (const wx of [x + 7, x + W - 19]) {
    const wy = base - 22;
    R(wx - 4, wy - 1, 20, 14, INK);
    R(wx - 3, wy, 3, 12, "#4f7a58");
    R(wx + 12, wy, 3, 12, "#4f7a58");
    R(wx + 1, wy, 10, 12, P.glow ? "#ffd772" : "#8fcfdf");
    R(wx + 1, wy, 10, 3, P.glow ? "#ffe9a8" : "#c4e9ee");
    R(wx + 5, wy, 2, 12, "#6a3c24");
    R(wx + 1, wy + 5, 10, 2, "#6a3c24");
    R(wx - 1, wy + 12, 14, 3, "#6a3c24");
    for (let i = 0; i < 6; i++) {
      R(wx + i * 2, wy + 10, 2, 2, P.leaf[3]);
      if (i % 2) dot(wx + i * 2, wy + 10, P.bloom[i % P.bloom.length]);
    }
  }
  if (P.glow)
    for (const wx of [x + 13, x + W - 13])
      for (let a = -14; a <= 14; a++)
        for (let b = 0; b < 8; b++) if ((a + b) % 3 === 0 && hash(a + wx, b) > Math.abs(a) / 16) dot(wx + a, base + 2 + b, "#c9a45f");
}

function fence(g: Paint, x: number, base: number, posts: number) {
  const { P, R } = g;
  for (const y of [base - 9, base - 5]) {
    R(x, y - 1, (posts - 1) * 10 + 2, 4, INK);
    R(x, y, (posts - 1) * 10 + 2, 2, P.trunk[0]);
  }
  for (let i = 0; i < posts; i++) {
    R(x + i * 10 - 1, base - 13, 5, 14, INK);
    R(x + i * 10, base - 12, 3, 12, P.trunk[0]);
    R(x + i * 10 + 2, base - 12, 1, 12, P.trunk[1]);
    R(x + i * 10, base - 12, 3, 1, P.wall[2]);
  }
}

// ---------- the opening scene: a wide composition and a phone composition ----------

export type Layout = "wide" | "narrow";
export const HERO = { wide: { w: 640, h: 220 }, narrow: { w: 400, h: 172 } };

export const heroPeaks = (layout: Layout) => (g: Paint) => {
  if (layout === "wide") range(g, [[430, 62, 0.62], [556, 96, 0.55], [268, 130, 0.42], [80, 136, 0.4]], 140, 21);
  else range(g, [[236, 34, 0.62], [132, 62, 0.5], [330, 58, 0.55], [40, 76, 0.4]], 92, 21);
};

export const heroHills = (layout: Layout) => (g: Paint) => {
  const base = layout === "wide" ? 152 : 104;
  const line = [base, 9, 41, 1.9] as const;
  hill(g, ...line, 5);
  for (let x = 4; x < g.w; x += 9) {
    if (g.hash(x >> 5, 3) < 0.34) continue; // gaps between the groves
    pine(g, x + Math.floor(g.hash(x, 1) * 5), hillTop(...line, x) + 5 + Math.floor(g.hash(x, 2) * 5), 12 + Math.floor(g.hash(x, 4) * 8), true);
  }
  hill(g, base + 16, 4, 57, 0.3, 6);
};

export const heroGround = (layout: Layout) => (g: Paint) => {
  if (layout === "wide") {
    const top = (x: number) => Math.round(178 - 9 * Math.exp(-(((x - 410) / 80) ** 2)) - 3 * Math.sin(x / 57));
    meadow(g, top, 2);
    for (const [x, r, s] of [[26, 16, 1], [78, 12, 2], [132, 17, 3], [328, 13, 4], [496, 17, 5], [580, 15, 6], [622, 11, 7]]) tree(g, x, top(x) + 5, r, s);
    path(g, [[411, 175], [398, 200], [300, 190], [296, 224]], 9, 44);
    cottage(g, 380, 175);
    fence(g, 448, 186, 6);
    fence(g, 190, 190, 6);
    for (const [x, y, r] of [[372, 178, 6], [449, 176, 7], [177, 192, 7], [258, 194, 5], [545, 196, 8]]) bush(g, x, y, r, x);
    for (const [x, y, n] of [[210, 200, 9], [238, 210, 7], [350, 206, 8], [440, 204, 11], [480, 213, 8], [120, 206, 8], [60, 196, 6], [580, 210, 9], [395, 214, 5]]) flowers(g, x, y, n, x + y);
  } else {
    const top = (x: number) => Math.round(128 - 6 * Math.exp(-(((x - 232) / 60) ** 2)) - 2 * Math.sin(x / 37));
    meadow(g, top, 2);
    for (const [x, r, s] of [[118, 16, 3], [292, 14, 5], [56, 13, 2], [352, 15, 6]]) tree(g, x, top(x) + 5, r, s);
    path(g, [[233, 127], [224, 148], [170, 142], [172, 176]], 8, 32);
    cottage(g, 202, 126);
    fence(g, 268, 142, 4);
    for (const [x, y, r] of [[196, 130, 5], [270, 128, 6], [112, 146, 6]]) bush(g, x, y, r, x);
    for (const [x, y, n] of [[140, 154, 8], [222, 158, 9], [262, 160, 7], [120, 164, 6], [300, 154, 6]]) flowers(g, x, y, n, x + y);
  }
  settle(g);
};

/** Thins the bottom rows out to plain grass, where the next layer of page picks up. */
function settle(g: Paint, rows = 16) {
  for (let y = g.h - rows; y < g.h; y++)
    for (let x = 0; x < g.w; x++) if (g.hash(x >> 1, y, 41) < (y - (g.h - rows) + 1) / rows) g.dot(x, y, g.P.grass[0]);
}

/** Grass tufts and the odd flower, fewer the further down they go. */
export const meadowTail = (g: Paint) => {
  const { w, h, P, hash, R, dot } = g;
  for (let i = 0; i < 520; i++) {
    const depth = hash(i, 21) ** 2.2;
    const x = Math.floor(hash(i, 22) * w), y = Math.floor(depth * (h - 4)) + 1;
    const c = hash(i, 23) > 0.5 ? P.grass[2] : P.grass[1];
    R(x, y, 1, 3, c);
    dot(x - 1, y + 2, c);
    R(x + 2, y + 1, 1, 2, c);
    if (i % 17 === 0) {
      R(x - 1, y, 3, 1, P.bloom[i % P.bloom.length]);
      R(x, y - 1, 1, 3, P.bloom[i % P.bloom.length]);
      dot(x, y, "#ffe9a0");
    }
  }
};

/** Close foreground: a framing tree and tall grass. */
export const heroFront = (layout: Layout) => (g: Paint) => {
  const { w, h, P, hash, R } = g;
  if (layout === "wide") {
    tree(g, 540, h + 2, 40, 12);
    tree(g, 36, h + 30, 34, 13);
    bush(g, 506, h + 2, 13, 14);
    bush(g, 122, h + 3, 12, 15);
    bush(g, 602, h + 2, 16, 16);
  } else {
    bush(g, 104, h + 2, 11, 14);
    bush(g, 300, h + 2, 13, 16);
  }
  for (let x = 0; x < w; x += 2) {
    g.layer.on = g.part === (hash(x, 8) > 0.5 ? "bloomA" : "bloomB");
    const tall = 3 + Math.floor(hash(x, 5) * 7);
    R(x, h - tall, 1, tall, hash(x, 6) > 0.5 ? P.grass[2] : P.leaf[2]);
    if (hash(x, 7) > 0.8) R(x + 1, h - tall + 2, 1, tall, P.grass[1]);
  }
  g.layer.on = g.part === "base";
};

export const cloud = (g: Paint) => {
  const { P, hash, dot, w, h } = g;
  const puffs = [[w * 0.25, h - 7, 6], [w * 0.45, h - 11, 9], [w * 0.66, h - 9, 7], [w * 0.82, h - 6, 5], [w * 0.1, h - 5, 4]];
  for (let y = 0; y < h - 3; y++)
    for (let x = 0; x < w; x++)
      if (puffs.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r)) dot(x, y, y > h - 9 && hash(x, y) > 0.3 ? P.cloud[1] : P.cloud[0]);
};

export const celestial = (g: Paint) => {
  const { dot, hash, time, w } = g;
  const moon = time === "night";
  const c = w / 2;
  for (let y = 0; y < w; y++)
    for (let x = 0; x < w; x++) {
      const d = Math.hypot(x - c + 0.5, y - c + 0.5);
      if (d < 10) dot(x, y, moon ? (hash(x >> 1, y >> 1) > 0.8 ? "#d5d3ea" : "#f3f0ff") : "#fff1ae");
      else if (d < c - 1 && (x + y) % 2 === 0 && hash(x, y) > d / c - 0.25) dot(x, y, moon ? "#6f6ca8" : "#fff6cc");
    }
};

export const stars = (g: Paint) => {
  for (let i = 0; i < g.w / 4; i++) {
    const x = Math.floor(g.hash(i, 1) * g.w), y = Math.floor(g.hash(i, 2) * g.h);
    g.dot(x, y, "#fdf6d8");
    if (i % 9 === 0) {
      g.R(x - 1, y, 3, 1, "#fdf6d8");
      g.R(x, y - 1, 1, 3, "#fdf6d8");
    }
  }
};

// ---------- horizons between sections, and the closing scene ----------

export const bandBack = (g: Paint) => {
  range(g, [[120, 14, 0.3], [330, 6, 0.34], [520, 18, 0.28]], 34, 8);
};
export const bandMid = (g: Paint) => {
  const line = [46, 5, 37, 0.8] as const;
  hill(g, ...line, 9);
  for (let x = 5; x < g.w; x += 11)
    if (g.hash(x >> 5, 8) > 0.4) pine(g, x + Math.floor(g.hash(x, 1) * 6), hillTop(...line, x) + 5, 11 + Math.floor(g.hash(x, 4) * 8), true);
};
export const bandFront = (g: Paint) => {
  const top = (x: number) => Math.round(62 - 3 * Math.sin(x / 41 + 1));
  meadow(g, top, 4);
  for (const [x, r, s] of [[36, 12, 1], [178, 10, 2], [236, 14, 3], [402, 11, 4], [468, 14, 5], [604, 12, 6]]) tree(g, x, top(x) + 4, r, s);
  for (const x of [90, 300, 360, 540]) flowers(g, x, 72, 7, x);
  fence(g, 108, 70, 5);
  settle(g, 8);
};

export const eveningHills = (g: Paint) => {
  range(g, [[438, 30, 0.45], [200, 58, 0.35], [590, 52, 0.4]], 80, 31);
  const line = [88, 8, 43, 2.4] as const;
  hill(g, ...line, 12);
  for (let x = 5; x < g.w; x += 10)
    if (g.hash(x >> 5, 9) > 0.35) pine(g, x + Math.floor(g.hash(x, 1) * 6), hillTop(...line, x) + 6, 12 + Math.floor(g.hash(x, 4) * 8), true);
};
export const eveningGround = (g: Paint) => {
  const top = (x: number) => Math.round(104 - 6 * Math.exp(-(((x - 386) / 70) ** 2)) - 2 * Math.sin(x / 47));
  meadow(g, top, 6);
  for (const [x, r, s] of [[214, 17, 1], [252, 11, 2], [446, 19, 3], [96, 15, 4], [548, 14, 5], [30, 17, 6]]) tree(g, x, top(x) + 6, r, s);
  path(g, [[387, 102], [378, 122], [318, 118], [320, 150]], 9, 34);
  cottage(g, 356, 101);
  fence(g, 252, 122, 6);
  for (const [x, y, r] of [[348, 104, 6], [424, 103, 7], [180, 130, 7]]) bush(g, x, y, r, x);
  for (const [x, y, n] of [[230, 134, 8], [360, 136, 7], [430, 130, 9], [130, 128, 7]]) flowers(g, x, y, n, x);
  if (g.P.glow)
    for (let i = 0; i < 46; i++) {
      const x = Math.floor(g.hash(i, 11) * g.w), y = 60 + Math.floor(g.hash(i, 12) * 80);
      g.dot(x, y, "#ffe88a");
      if (i % 4 === 0) g.R(x - 1, y, 3, 1, "#ffe88a");
    }
};

// ---------- About ----------

/** Behind pixel Via in the photo frame: the same hills, grass and flowers as the opening scene. */
export const portraitScene = (g: Paint) => {
  hill(g, 58, 5, 17, 1.2, 5);
  for (const [x, size] of [[6, 13], [15, 17], [66, 16], [75, 12]]) pine(g, x, 62, size, true);
  const top = (x: number) => Math.round(70 - 3 * Math.sin(x / 19));
  meadow(g, top, 2);
  for (const [x, y, r] of [[8, 80, 7], [72, 78, 7]]) bush(g, x, y, r, x);
  const part = g.part;
  for (const bloom of ["bloomA", "bloomB"] as const) {
    g.part = bloom;
    g.layer.on = false;
    for (const [x, y, n] of [[14, 92, 7], [66, 90, 8], [20, 104, 5], [62, 104, 5]]) flowers(g, x, y, n, x + y);
  }
  g.part = part;
  g.layer.on = true;
};

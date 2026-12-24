export type Time = "day" | "golden" | "evening" | "night";

export type Palette = {
  peak: [string, string, string]; // lit, shaded, haze
  hill: [string, string, string]; // body, lit lip, shade
  grass: [string, string, string]; // base, lit, dark
  leaf: [string, string, string, string, string]; // outline to highlight
  trunk: [string, string];
  roof: [string, string, string];
  wall: [string, string, string];
  path: [string, string, string];
  cloud: [string, string];
  bloom: string[];
  glow: boolean;
};

export const PALETTES: Record<Time, Palette> = {
  day: {
    peak: ["#9bc0c9", "#7b9fb6", "#c9e0d6"], hill: ["#73a975", "#98c583", "#5b9069"],
    grass: ["#6faa48", "#93c455", "#4f8b3b"], leaf: ["#23442e", "#356b36", "#4f8f3c", "#74ae46", "#a5cd5a"],
    trunk: ["#8a5632", "#5d371f"], roof: ["#bd4c39", "#dc7450", "#8d302d"], wall: ["#efd49c", "#d3ad73", "#fbe7b8"],
    path: ["#dcb577", "#b98a55", "#efd39a"], cloud: ["#fffdf4", "#d9e7e4"], bloom: ["#ffd23f", "#fff8ea", "#f08a86", "#b9a0e8"], glow: false,
  },
  golden: {
    peak: ["#c7a7a0", "#a58597", "#ecd3b4"], hill: ["#a5a259", "#cdbb66", "#848a50"],
    grass: ["#94a041", "#c2b84e", "#6d8036"], leaf: ["#3b3a27", "#5d6030", "#808036", "#ab9a3c", "#d9ba4c"],
    trunk: ["#8c5130", "#5c301f"], roof: ["#b9472f", "#dc6e40", "#852c28"], wall: ["#f1c88a", "#d29c63", "#ffdfa4"],
    path: ["#dfa766", "#b57b47", "#f2c585"], cloud: ["#fff1d6", "#f1c7ae"], bloom: ["#ffd23f", "#fff0d0", "#ee7866", "#d99ad0"], glow: false,
  },
  evening: {
    peak: ["#8a6488", "#6b4a77", "#c98a86"], hill: ["#6a5a66", "#8d7168", "#51475c"],
    grass: ["#53644a", "#6f7a4e", "#3b4a40"], leaf: ["#1f2430", "#2e3a38", "#3e503c", "#55653f", "#7c7a45"],
    trunk: ["#63402f", "#422921"], roof: ["#8c3b44", "#ad5450", "#622738"], wall: ["#bd8f7c", "#976c68", "#d9a98a"],
    path: ["#a87a64", "#84594f", "#c29273"], cloud: ["#f0a99a", "#b57491"], bloom: ["#ffd23f", "#ffe3c4", "#ea7d80", "#a98ad0"], glow: true,
  },
  night: {
    peak: ["#46507f", "#363d68", "#4f5286"], hill: ["#2c4a5c", "#3d6170", "#213a4c"],
    grass: ["#27493f", "#35604a", "#1b3633"], leaf: ["#0d1b25", "#153033", "#1f4039", "#2d5541", "#44704c"],
    trunk: ["#4b3340", "#32222e"], roof: ["#6b3550", "#874563", "#48233b"], wall: ["#8d7688", "#6d596f", "#a58c98"],
    path: ["#6c5a6c", "#514357", "#836e7b"], cloud: ["#4d4f82", "#3b3c6a"], bloom: ["#d9b84a", "#b9bde0", "#a96178", "#7f6fb0"], glow: true,
  },
};

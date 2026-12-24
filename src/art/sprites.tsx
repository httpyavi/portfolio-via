/** Original little pixel objects for the trophy shelf, drawn as character grids. */
const COLORS: Record<string, string> = {
  o: "#2b1d27", g: "#ffcf3a", h: "#fff0a8", d: "#c98a16", s: "#d5dbe6", t: "#ffffff", u: "#8f99ad",
  b: "#d9854a", c: "#f6b27a", e: "#98532a", r: "#d8454f", n: "#3f6fc4", w: "#8a5332", p: "#fffaec", l: "#bfae98", m: "#4f8f3c",
};

const cup = [
  "..oooooooooo..", "..ohhgggggdo..", "ooohgggggggooo", "ogohgggggggogo", "ogohgggggddogo",
  ".ooohgggddooo.", "....ohggdo....", ".....ogdo.....", ".....ogdo.....", "....ohggdo....",
  "...oooooooo...", "...owwwwwwo...", "...owwppwwo...", "...oooooooo...",
];
const recolor = (rows: string[], map: Record<string, string>) => rows.map((r) => r.replace(/[ghd]/g, (c) => map[c]));
const medal = [
  "...rrr..nnn...", "...orro.onno..", "....orronno...", ".....orno.....", "....oooooo....",
  "...ohhggggo...", "..ohggggggdo..", "..ohggppggdo..", "..oggpppggdo..", "..ogggpgggdo..",
  "..oggggggddo..", "...oggggddo...", "....oooooo....", "..............",
];

const SPRITES = {
  gold: cup,
  silver: recolor(cup, { g: "s", h: "t", d: "u" }),
  medal,
  bronze: recolor(medal, { g: "b", h: "c", d: "e" }),
  paper: [
    "oooooooooooooo", "oppppppppppppo", "oppllllllllppo", "oppppppppppppo", "opllllllllllpo",
    "opllllllllppo.", "oppppppppppppo", "opllllppprrrpo", "opppppppprgrpo", "opllllppprrrpo",
    "opppppppppr.ro", "oppppppppppppo", "oooooooooooooo",
  ],
};
export type SpriteName = keyof typeof SPRITES;

export function Sprite({ name }: { name: SpriteName }) {
  const rows = SPRITES[name];
  return (
    <svg className="sprite" viewBox={`0 0 14 ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (COLORS[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[c]} /> : null)),
      )}
    </svg>
  );
}

/** Original 12x12 pixel icons for the skill panel. One character per pixel. */
const COLORS: Record<string, string> = {
  o: "#2b1d27", w: "#fffaee", y: "#ffcf3a", r: "#d8454f", b: "#3f6fc4", g: "#4f9a46", p: "#8a5bb8", c: "#57b9c9", n: "#e8701f", m: "#6b3a22",
};

const ICONS = {
  // group headings
  design: ["..........oo", ".........orr", "........orro", ".......oyyo.", "......oyyo..", ".....oyyo...", "....oyyo....", "...oyyo.....", "..owyo......", "..owwo......", ".oooo.......", "............"],
  code: ["............", "...o....o...", "..oo....oo..", ".oo......oo.", "oo...bb...oo", "o....bb....o", "oo...bb...oo", ".oo......oo.", "..oo....oo..", "...o....o...", "............", "............"],
  data: ["............", "..........oo", "..........og", "......oo..og", "......oy..og", "..oo..oy..og", "..oc..oy..og", "..oc..oy..og", "..oc..oy..og", "oooooooooooo", "............", "............"],
  // skills
  frame: ["..o......o..", "..o......o..", "oooooooooooo", "..orrrrrro..", "..orrrrrro..", "..orrrrrro..", "..orrrrrro..", "..orrrrrro..", "oooooooooooo", "..o......o..", "..o......o..", "............"],
  palette: ["....oooo....", "..oowwwwoo..", ".owrrwwyywo.", ".owrrwwyywo.", "owwwwwwwwwwo", "owbbwwwwwwwo", "owbbwwwooooo", "owwwwwo.....", ".owggwwo....", "..owggwwo...", "...oooooo...", "............"],
  layout: ["oooooooooooo", "orwywwwwwwwo", "oooooooooooo", "owwwwwwwwwwo", "owbbbwcccwwo", "owbbbwwwwwwo", "owbbbwccccwo", "owbbbwwwwwwo", "owwwwwwyyywo", "owwwwwwwwwwo", "oooooooooooo", "............"],
  star: [".....oo.....", "....oyyo....", "....oyyo....", "ooooyyyyoooo", "oyyyyyyyyyyo", ".oyyyyyyyyo.", "..oyyyyyyo..", "..oyyyyyyo..", ".oyyyooyyyo.", ".oyoo..ooyo.", ".oo......oo.", "............"],
  brush: ["..........oo", ".........onn", "........onno", ".......onno.", "......onno..", ".....owwo...", "....owwo....", "..oopoo.....", ".opppo......", ".opppo......", "opppo.......", "oooo........"],
  html: ["oooooooooooo", "onnnnnnnnnno", "onnwwwwwwnno", "onnwnnnnnnno", "onnwnnnnnnno", "onnwwwwwwnno", "onnnnnnnwnno", "onnnnnnnwnno", ".onwwwwwwno.", "..onnnnnno..", "...oooooo...", "............"],
  css: ["oooooooooooo", "obbbbbbbbbbo", "obbwwwwwwbbo", "obbbbbbbwbbo", "obbbbbbbwbbo", "obbwwwwwwbbo", "obbbbbbbwbbo", "obbbbbbbwbbo", ".obwwwwwwbo.", "..obbbbbbo..", "...oooooo...", "............"],
  braces: ["oooooooooooo", "oyyyyyyyyyyo", "oyyooyyooyyo", "oyyoyyyyoyyo", "oyyoyyyyoyyo", "oyoyyyyyyoyo", "oyyoyyyyoyyo", "oyyoyyyyoyyo", "oyyooyyooyyo", "oyyyyyyyyyyo", "oooooooooooo", "............"],
  database: ["...oooooo...", ".oocccccco..", "occcccccccco", "oooccccccooo", "occoooooocco", "occcccccccco", "oooccccccooo", "occoooooocco", "occcccccccco", ".oocccccco..", "...oooooo...", "............"],
  script: ["oooooooooooo", "oggggggggggo", "oooooooooooo", "owwwwwwwwwwo", "owgwwwwwwwwo", "owwgwwwwwwwo", "owwwgwwwwwwo", "owwgwwwwwwwo", "owgwwwggggwo", "owwwwwwwwwwo", "oooooooooooo", "............"],
  grid: ["oooooooooooo", "oggoggoggggo", "oggoggoggggo", "oooooooooooo", "owwowwowwwwo", "owwowwowwwwo", "oooooooooooo", "owwowwowwwwo", "owwowwowwwwo", "oooooooooooo", "............", "............"],
  bars: ["............", "........oooo", "........oyyo", "........oyyo", "....ooooyyyo", "....oyyoyyyo", "....oyyoyyyo", "ooooyyyoyyyo", "oyyoyyyoyyyo", "oyyoyyyoyyyo", "oooooooooooo", "............"],
  scatter: ["o...........", "o.......bb..", "o.......bb..", "o...rr......", "o...rr...gg.", "o........gg.", "o.....yy....", "o.bb..yy....", "o.bb........", "o...........", "oooooooooooo", "............"],
  // profile card
  bullet: [".....oo.....", "....oyyo....", "....oyyo....", "ooooyyyyoooo", "oyyyyyyyyyyo", ".oyyyyyyyyo.", "..oyyyyyyo..", "..oyyyyyyo..", ".oyyyooyyyo.", ".oyoo..ooyo.", ".oo......oo.", "............"],
  heart: ["............", ".ooo....ooo.", "orrro..orrro", "orwrroorrrro", "orwrrrrrrrro", "orrrrrrrrrro", ".orrrrrrrro.", "..orrrrrro..", "...orrrro...", "....orro....", ".....oo.....", "............"],
  cross: ["............", ".oo......oo.", "orro....orro", "orrro..orrro", ".orrroorrro.", "..orrrrrro..", "...orrrro...", "..orrrrrro..", ".orrroorrro.", "orrro..orrro", "orro....orro", ".oo......oo."],
  book: ["............", ".oooo..oooo.", "owwwwoowwwwo", "owggwoowggwo", "owwwwoowwwwo", "owggwoowggwo", "owwwwoowwwwo", "owggwoowggwo", "owwwwoowwwwo", "obbbboobbbbo", ".oooooooooo.", "............"],
  screen: ["...o....o...", "....o..o....", ".....oo.....", "oooooooooooo", "onnnnnnnnnno", "onccccccnyno", "oncwcccc nno", "onccccccnyno", "onccccccnnno", "onnnnnnnnnno", "oooooooooooo", "..oo....oo.."],
  pad: ["............", "............", "..oooooooo..", ".oppppppppo.", "oppwppppyppo", "opwwwppppprp", "oppwppppbppo", "oppppooooppo", "opppo..opppo", ".ooo....ooo.", "............", "............"],
  cookie: ["....oooo....", "..ooyyyyoo..", ".oyynyyyyyo.", ".oyyyyynnyo.", "oyyyyyynnyyo", "oynnyyyyyyyo", "oynnyynyyyyo", "oyyyyyyyynyo", ".oyyynyyyyo.", ".oyyyyyyyyo.", "..ooyyyyoo..", "....oooo...."],
  wonky: [".ooo........", ".onnooo.....", ".oncnnnooo..", ".onccccnnno.", ".onccccyyno.", ".ongggcccno.", ".onggggccno.", ".onngggggno.", ".ooonnnggno.", "....ooonnno.", ".......oooo.", "..........o."],
  cake: ["......n.....", ".....nyn....", "......o.....", "......w.....", "..oooooooo..", "..owwwwwwo..", "..owrwwrwo..", ".oooooooooo.", ".orrrrrrrro.", ".owwwwwwwwo.", ".orrrrrrrro.", ".oooooooooo."],
  bloom: ["....oooo....", "...orrrro...", ".ooorrrrooo.", "orrorrrrorro", "orrroyyorrro", "orrroyyorrro", "orrorrrrorro", ".ooorrrrooo.", "...orrrro...", "....oooo....", ".....og.....", "...ggog....."],
  shake: [".......oo...", "......or....", ".....or.....", "..oooroooo..", "..owwrwwwo..", "..oyyryyyo..", "..oyyyyyyo..", "..oynyyyyo..", "...oyyyyo...", "...oyynyo...", "...oyyyyo...", "....oooo...."],
  brownie: ["............", "............", "...oooooooo.", "..onnwnnnno.", ".onnnnnnwno.", ".oooooooooo.", ".ommmmmmmmo.", ".ommnmmmmmo.", ".ommmmmmnmo.", ".oooooooooo.", "............", "............"],
  dark: ["oooooooooooo", "obbbbbbbbbbo", "obbyybbbbwbo", "obyybbbbbbbo", "obyybbbbbbbo", "obyyybbybbbo", "obbyyyyybbbo", "obbbyyybbbbo", "obwbbbbbbbbo", "obbbbbbbwbbo", "obbbbbbbbbbo", "oooooooooooo"],
  noise: ["............", "....oo....r.", "...opo...r..", "..oppo..r...", "ooopppo...r.", "opppppo.rr.r", "opppppo.....", "ooopppo...r.", "..oppo..r...", "...opo...r..", "....oo....r.", "............"],
};
export type IconName = keyof typeof ICONS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      {ICONS[name].flatMap((row, y) =>
        [...row].map((c, x) => (COLORS[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[c]} /> : null)),
      )}
    </svg>
  );
}

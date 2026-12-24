import { useEffect, useMemo, useRef, useState } from "react";
import { drawVia, PALETTE, VIA_H, VIA_W, type Face, type Pose } from "../art/via";
import { usePrefersReducedMotion } from "../hooks";

const LINES = ["Hi there!", "I'm Via!", "Nice to meet you"];

export type Mood = "idle" | "sit" | "point" | "examine" | "popcorn" | "greet" | "walk";

function Sprite({ pose, blink, look, viewBox = `0 0 ${VIA_W} ${VIA_H}` }: { pose: Pose; viewBox?: string } & Face) {
  const rects = useMemo(() => {
    const out: { x: number; y: number; w: number; fill: string }[] = [];
    drawVia(pose, { blink, look }).forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const c = row[x];
        if (!c) continue;
        let w = 1;
        while (row[x + w] === c) w++;
        out.push({ x, y, w, fill: PALETTE[c] });
        x += w - 1;
      }
    });
    return out;
  }, [pose, blink, look]);
  return (
    <svg viewBox={viewBox} shapeRendering="crispEdges">
      {rects.map((r) => <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w + 0.02} height={1.02} fill={r.fill} />)}
    </svg>
  );
}

/** Head and shoulders, for the dialogue box. Eyes close contentedly once a message is sent. */
export function ViaPortrait({ happy = false }: { happy?: boolean }) {
  return <Sprite pose="idle" blink={happy} viewBox="4 4 24 26" />;
}

/** Pixel Via from the waist up (her hoodie ends at row 35), waving for as long as `active` is true. Decorative, so it can sit inside a button. */
export function WavingVia({ active }: { active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [up, setUp] = useState(false);
  useEffect(() => {
    if (!active || reduced) return;
    const t = window.setInterval(() => setUp((v) => !v), 420); // same pace as her other waves
    return () => window.clearInterval(t);
  }, [active, reduced]);
  return <Sprite pose={up ? "wave2" : "wave"} viewBox="1 3 30 33" />;
}

/**
 * Mostly still. Blinks and glances now and then, hops once when she first comes into view,
 * and walks only while the page is scrolling. Click her and she waves, hops and says the next line.
 */
export function Via({ mood = "idle", hop = false, className = "" }: { mood?: Mood; hop?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [seen, setSeen] = useState(false);
  const [tick, setTick] = useState(0);
  const [scrolling, setScrolling] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [talking, setTalking] = useState(false);

  useEffect(() => {
    if (!talking) return;
    const t = window.setTimeout(() => setTalking(false), 2600);
    return () => window.clearTimeout(t);
  }, [talking, clicks]);
  const greet = () => {
    setClicks((n) => n + 1);
    setTalking(true);
  };

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  // one tick every 140ms, only while on screen
  useEffect(() => {
    if (reduced || !seen) return;
    const t = window.setInterval(() => setTick((n) => n + 1), 140);
    return () => window.clearInterval(t);
  }, [reduced, seen]);

  useEffect(() => {
    if (mood !== "walk" || reduced) return;
    let stop = 0;
    const onScroll = () => {
      setScrolling(true);
      window.clearTimeout(stop);
      stop = window.setTimeout(() => setScrolling(false), 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(stop);
    };
  }, [mood, reduced]);

  let pose: Pose = mood === "walk" || mood === "greet" ? "idle" : mood;
  if (mood === "walk" && scrolling) pose = (["walk1", "walk2", "walk3", "walk4"] as const)[tick % 4];
  // a wave when she first appears, then again every so often
  if (mood === "greet" && !reduced && tick % 70 < 18) pose = tick % 6 < 3 ? "wave" : "wave2";
  if (mood === "greet" && reduced) pose = "wave";
  if (talking) pose = reduced || tick % 6 < 3 ? "wave" : "wave2";
  const blink = !reduced && tick % 29 === 21;
  const look = !reduced && mood === "idle" && tick % 90 > 55 && tick % 90 < 66 ? 1 : 0;

  return (
    <div ref={ref} className={`via ${hop && seen ? "via-hop" : ""} ${className}`}>
      <button type="button" className="via-button" aria-label="Say hi to pixel Via" onClick={greet}>
        {/* the key restarts the hop on every click */}
        <span key={clicks} className={clicks ? "via-jump" : ""} aria-hidden="true">
          <Sprite pose={pose} blink={blink} look={look} />
        </span>
      </button>
      <span role="status">
        {talking && <span className="via-bubble">{LINES[(clicks - 1) % LINES.length]}</span>}
      </span>
    </div>
  );
}

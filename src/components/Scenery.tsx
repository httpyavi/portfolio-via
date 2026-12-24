import { useEffect, useRef } from "react";
import { DayNight } from "./PixelCanvas";
import type { Paint } from "../art/scenery";
import type { Time } from "../art/palette";

/** A landscape layer whose trees, flowers and grass sway on their own. */
export function Swaying({ w, h, draw, time, flowers = true }: { w: number; h: number; draw: (g: Paint) => void; time?: Time; flowers?: boolean }) {
  return (
    <>
      <DayNight w={w} h={h} draw={draw} time={time} />
      {flowers && <DayNight w={w} h={h} draw={draw} time={time} part="bloomA" className="sway-a" />}
      {flowers && <DayNight w={w} h={h} draw={draw} time={time} part="bloomB" className="sway-b" />}
      <DayNight w={w} h={h} draw={draw} time={time} part="leaves" className="sway-leaves" />
    </>
  );
}

/** Chimney smoke. x and y are art pixels from the scene's centre line and bottom edge. */
export function Smoke({ x, y }: { x: number; y: number }) {
  return (
    <div className="smoke" style={{ left: `calc(50% + var(--px) * ${x})`, bottom: `calc(var(--px) * ${y})` }}>
      {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ animationDelay: `${i * -1.2}s` }} />)}
    </div>
  );
}

/** Pauses a scene's animations while it is off screen. */
export function usePauseOffscreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const watch = new IntersectionObserver(([entry]) => el.toggleAttribute("data-idle", !entry.isIntersecting));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return ref;
}

import { useEffect, useRef } from "react";
import { painter, type Paint, type Part } from "../art/scenery";
import type { Time } from "../art/palette";
import { useTheme } from "../theme";

type Props = {
  w: number; h: number; draw: (g: Paint) => void; className?: string; speed?: number; time?: Time; part?: Part;
};

/** Art pixels are drawn 1:1, then shown at --px screen pixels each, so nothing blurs or stretches. */
export function PixelCanvas({ w, h, draw, className = "", speed, time = "day", part = "base" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const night = useTheme() === "night";
  const painted = useRef("");
  // a night copy isn't needed until night, so it waits for a quiet moment
  const later = time === "night" && !night;

  useEffect(() => {
    const key = `${w} ${h} ${time} ${part}`;
    const paint = () => {
      const ctx = ref.current?.getContext("2d", { willReadFrequently: true }); // many tiny fills are quicker on the CPU
      if (!ctx || painted.current === key) return;
      painted.current = key;
      ctx.clearRect(0, 0, w, h);
      draw(painter(ctx, w, h, time, part));
    };
    if (!later) return paint();
    const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 600));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(paint);
    return () => cancel(handle);
  }, [w, h, draw, time, part, later]);

  return (
    <canvas ref={ref} width={w} height={h} aria-hidden="true" data-speed={speed} className={`pixel ${className}`}
      style={{ width: `calc(var(--px) * ${w})`, height: `calc(var(--px) * ${h})` }} />
  );
}

/** The same scenery painted twice; the night copy fades in over the day one. */
export function DayNight({ time = "day", className = "", speed, ...rest }: Props) {
  return (
    <div className={`duo ${className}`} data-speed={speed}>
      <PixelCanvas {...rest} time={time} className="land" />
      <PixelCanvas {...rest} time="night" className="land at-night" />
    </div>
  );
}

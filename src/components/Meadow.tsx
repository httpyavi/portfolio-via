import { DayNight } from "./PixelCanvas";
import { meadowTail } from "../art/scenery";
import type { Time } from "../art/palette";

/** The grass under a landscape, thinning into the page so no section ends on a hard edge. */
export function Meadow({ time = "day" }: { time?: Time }) {
  return (
    <div className={`meadow meadow-${time}`} aria-hidden="true">
      <DayNight w={640} h={56} draw={meadowTail} className="meadow-tufts" time={time} />
    </div>
  );
}

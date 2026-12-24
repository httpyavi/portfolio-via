import { Meadow } from "./Meadow";
import { DayNight } from "./PixelCanvas";
import { Swaying, usePauseOffscreen } from "./Scenery";
import { Via } from "./Via";
import { bandBack, bandFront, bandMid } from "../art/scenery";

/** A golden-hour horizon between the work and everything after it. */
export function Band() {
  const scene = usePauseOffscreen<HTMLDivElement>();
  return (
    <div ref={scene} className="horizon" aria-hidden="true">
      <section className="band">
        <DayNight w={640} h={80} draw={bandBack} speed={34} time="golden" />
        <DayNight w={640} h={80} draw={bandMid} speed={18} time="golden" />
        <Swaying w={640} h={80} draw={bandFront} time="golden" />
        <div className="stroll-via"><Via mood="walk" /></div>
      </section>
      <Meadow time="golden" />
    </div>
  );
}

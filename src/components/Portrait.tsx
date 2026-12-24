import { useState } from "react";
import { DayNight } from "./PixelCanvas";
import { WavingVia } from "./Via";
import { portraitScene } from "../art/scenery";

/**
 * The photo in a pixel-art frame, like picking a character. The photo itself is untouched.
 * With `swap`, hovering (or tapping) fades to pixel Via, waving, in the same space.
 */
export function Portrait({ swap = false }: { swap?: boolean }) {
  const [pixel, setPixel] = useState(false);
  return (
    <figure className="avatar">
      <div className="avatar-frame px-frame">
        <img src="./img/via.webp" alt="Portrait of Via Celis" width="720" height="900" />
        {swap && (
          <button
            type="button"
            className="avatar-swap"
            aria-label="Show pixel Via instead of the photo"
            aria-pressed={pixel}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPixel(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setPixel(false)}
            // a mouse already swaps by hovering; taps and the keyboard toggle
            onClick={(e) => (e.nativeEvent as PointerEvent).pointerType !== "mouse" && setPixel((v) => !v)}
          >
            <DayNight w={80} h={112} draw={portraitScene} className="avatar-scene" />
            <span aria-hidden="true"><WavingVia active={pixel} /></span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="avatar-name" translate="no">Via Celis</span>
      </figcaption>
    </figure>
  );
}

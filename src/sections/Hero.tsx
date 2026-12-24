import { useMemo } from "react";
import { DayNight, PixelCanvas } from "../components/PixelCanvas";
import { Smoke, Swaying, usePauseOffscreen } from "../components/Scenery";
import { Via } from "../components/Via";
import { celestial, cloud, HERO, heroFront, heroGround, heroHills, heroPeaks, stars, type Layout } from "../art/scenery";
import { useMediaQuery } from "../hooks";

export function Hero() {
  const layout: Layout = useMediaQuery("(min-width: 900px)") ? "wide" : "narrow";
  const scene = usePauseOffscreen<HTMLElement>();
  const { w, h } = HERO[layout];
  const art = useMemo(
    () => ({ peaks: heroPeaks(layout), hills: heroHills(layout), ground: heroGround(layout), front: heroFront(layout) }),
    [layout],
  );

  return (
    <section id="home" ref={scene} className={`hero hero-${layout}`}>
      <div className="sky sky-dusk" aria-hidden="true" />
      <div className="sky sky-night" aria-hidden="true" />
      <div className="hero-copy">
        <h1 translate="no">Via Celis</h1>
        <p className="hero-line">UI/UX designer and front-end developer</p>
        <p>I design mobile and web interfaces in Figma. One of them is SAKAY, a tricycle booking platform for Calapan City.</p>
        <p className="links">
          <a className="btn" href="#work">See my work</a>
          <a className="btn ghost" href="#contact">Get in touch</a>
        </p>
      </div>

      <div className="scene" style={{ "--h": h } as React.CSSProperties} aria-hidden="true">
        <PixelCanvas w={w} h={110} draw={stars} time="day" className="hero-stars" />
        <div className="orb sun" data-speed="170"><PixelCanvas w={44} h={44} draw={celestial} /></div>
        <div className="orb moon" data-speed="170"><PixelCanvas w={44} h={44} draw={celestial} time="night" /></div>
        {[1, 2, 3].map((n) => (
          <div key={n} className={`cloud cloud-${n}`}>
            {/* drift is on the outer box, scroll parallax on the inner one */}
            <div className="cloud-lift" data-speed={[270, 200, 300][n - 1]}>
              <PixelCanvas w={52} h={24} draw={cloud} />
              <PixelCanvas w={52} h={24} draw={cloud} time="night" className="at-night" />
            </div>
          </div>
        ))}
        <DayNight w={w} h={h} draw={art.peaks} speed={240} />
        <DayNight w={w} h={h} draw={art.hills} speed={120} />
        <div className="land-group" data-speed="20">
          <Swaying w={w} h={h} draw={art.ground} />
          <Smoke {...(layout === "wide" ? { x: 108, y: 109 } : { x: 50, y: 110 })} />
          <Via mood="greet" className="hero-via" />
        </div>
        <div className="land-group front" data-speed="-130">
          <Swaying w={w} h={h} draw={art.front} />
        </div>
      </div>
    </section>
  );
}

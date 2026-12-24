import { useLayoutEffect, useRef } from "react";
import { startMotion } from "./motion";
import { ThemeContext, useThemeState } from "./theme";
import { BackToTop } from "./components/BackToTop";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Portrait } from "./components/Portrait";
import { Contact } from "./sections/Contact";

export function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  const { theme, toggle } = useThemeState();
  useLayoutEffect(() => startMotion(root.current!), []);

  return (
    <ThemeContext.Provider value={theme}>
      <div ref={root}>
        <a className="skip" href="#story">Skip to content</a>
        <Nav onToggleTheme={toggle} home="./" />
        <main>
          <section id="story" className="story">
            <div className="wrap">
              <p><a className="btn ghost small-btn" href="./#about">Back to the portfolio</a></p>
              <div className="story-grid">
                <Portrait />
                <div>
                  <h1 className="title">More about me</h1>
                  <p>I’m a fourth-year Information Technology student in Calapan City, working as a UI/UX designer and front-end developer. Whether I’m designing interfaces, illustrating visuals or building for the web, I’m chasing that sweet spot where creativity meets functionality.</p>
                  <p>For me, great design isn’t just about making things look good. It’s about making them feel effortless. If a graphic is slightly off, it bothers me until I fix it.</p>
                  <dl className="facts">
                    <div><dt>Leaning towards</dt><dd>UI/UX, front-end and data</dd></div>
                    <div><dt>Off the clock</dt><dd>Reading, watching, doodling and games, with snacks nearby</dd></div>
                    <div><dt>Studying</dt><dd>BS in Information Technology, Divine Word College of Calapan</dd></div>
                    <div><dt>Next</dt><dd>Internship from January 2027</dd></div>
                  </dl>
                  <h2>Beyond the screen</h2>
                  <p>As Department Secretary of the School of IT (2024 to 2025), I prepared proposals for 21 activities, two semestral reports and more than 20 event reports, and designed publicity materials.</p>
                  <p>In 2024 I served as Overall Creatives for the 6th MIMAROPA Regional IT Congress, leading its branding.</p>
                  <p className="links">
                    <a className="btn" href="./#work">See my work</a>
                    <a className="btn ghost" href="./#achievements">See achievements</a>
                  </p>
                </div>
              </div>
            </div>
          </section>
          <Contact />
        </main>
        <BackToTop />
        <Cursor />
      </div>
    </ThemeContext.Provider>
  );
}

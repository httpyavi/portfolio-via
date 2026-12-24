import { useLayoutEffect, useRef } from "react";
import { useHashScroll } from "./hooks";
import { startMotion } from "./motion";
import { ThemeContext, useThemeState } from "./theme";
import { Nav } from "./components/Nav";
import { Band } from "./components/Band";
import { Lightbox } from "./components/Lightbox";
import { BackToTop } from "./components/BackToTop";
import { Cursor } from "./components/Cursor";
import { Meadow } from "./components/Meadow";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Work } from "./sections/Work";
import { Skills } from "./sections/Skills";
import { Achievements } from "./sections/Achievements";
import { Journey } from "./sections/Journey";
import { Contact } from "./sections/Contact";

export function App() {
  const root = useRef<HTMLDivElement>(null);
  const { theme, toggle } = useThemeState();
  useLayoutEffect(() => startMotion(root.current!), []);
  useHashScroll();

  return (
    <ThemeContext.Provider value={theme}>
      <div ref={root}>
        <a className="skip" href="#about">Skip to content</a>
        <Nav onToggleTheme={toggle} />
        <main>
          <Hero />
          <Meadow />
          <About />
          <div id="work">
            <Work />
          </div>
          <Band />
          <Skills />
          <Achievements />
          <Journey />
          <Contact />
        </main>
        <Lightbox />
        <BackToTop />
        <Cursor />
      </div>
    </ThemeContext.Provider>
  );
}

import { useLayoutEffect, useRef } from "react";
import { startMotion } from "./motion";
import { ThemeContext, useThemeState } from "./theme";
import { BackToTop } from "./components/BackToTop";
import { Cursor } from "./components/Cursor";
import { Lightbox } from "./components/Lightbox";
import { Nav } from "./components/Nav";
import { Contact } from "./sections/Contact";
import { MoreWork } from "./sections/MoreWork";

export function WorksPage() {
  const root = useRef<HTMLDivElement>(null);
  const { theme, toggle } = useThemeState();
  useLayoutEffect(() => startMotion(root.current!), []);

  return (
    <ThemeContext.Provider value={theme}>
      <div ref={root}>
        <a className="skip" href="#more">Skip to content</a>
        <Nav onToggleTheme={toggle} home="./" page="work" />
        <main>
          <MoreWork />
          <Contact />
        </main>
        <Lightbox />
        <BackToTop />
        <Cursor />
      </div>
    </ThemeContext.Provider>
  );
}

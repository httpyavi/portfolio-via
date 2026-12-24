import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "day" | "night";
export const ThemeContext = createContext<Theme>("day");
export const useTheme = () => useContext(ThemeContext);

const KEY = "via-theme";
const system = () => window.matchMedia("(prefers-color-scheme: dark)");
const saved = (): Theme | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "day" || v === "night" ? v : null;
  } catch {
    return null; // storage can be blocked
  }
};

/** Follows the system until the visitor chooses, then remembers the choice. */
export function useThemeState() {
  const [theme, setTheme] = useState<Theme>(() => saved() ?? (system().matches ? "night" : "day"));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "night" ? "#1b1a38" : "#a9d6e6");
  }, [theme]);

  useEffect(() => {
    const m = system();
    const follow = () => !saved() && setTheme(m.matches ? "night" : "day");
    m.addEventListener("change", follow);
    return () => m.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next = theme === "day" ? "night" : "day";
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* the choice just won't persist */
    }
    setTheme(next);
  };
  return { theme, toggle };
}

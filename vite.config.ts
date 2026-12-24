import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works under /portfolio-via/ on GitHub Pages.
export default defineConfig({
  base: "./",
  plugins: [react()],
  // real pages, so a direct link to about.html or works.html works on any static host
  build: { rollupOptions: { input: ["index.html", "about.html", "works.html"] } },
});

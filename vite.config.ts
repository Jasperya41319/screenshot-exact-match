import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Static single-page app: `vite build` writes dist/, and vercel.json sends every
// unknown path to dist/index.html so React Router handles it in the browser.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Resolves the @/ alias from tsconfig.json paths.
    tsconfigPaths: true,
    dedupe: ["react", "react-dom"],
  },
});

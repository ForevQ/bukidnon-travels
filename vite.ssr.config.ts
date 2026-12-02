import path from "path";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Server bundle used only at build time (see scripts/prerender.mjs). It renders
// the app to HTML so the production page ships with its content already in place.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    ssr: true,
    outDir: ".prerender",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "src/entry-server.tsx"),
    },
  },
});

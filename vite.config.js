import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// GitHub Pages: https://xxfahdxxf.github.io/neon-cloud/
// لا تغيّر القيمة الافتراضية "/neon-cloud/" وإلا ستنكسر روابط الموقع المنشور.
// للتطوير المحلي على الجذر فقط: VITE_BASE=/ npm run dev
export default defineConfig({
  base: process.env.VITE_BASE ?? "/neon-cloud/",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});

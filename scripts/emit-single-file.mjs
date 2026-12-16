/**
 * ينسخ ناتج البناء (dist/index.html) إلى نسخة مستقلة واحدة: neon-cloud.html
 * النسخة تعمل بفتح الملف مباشرة لأن Vite + vite-plugin-singlefile يدمجان JS/CSS داخلها.
 */
import { copyFileSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const distFile = resolve(process.cwd(), "dist/index.html");
if (!existsSync(distFile)) {
  console.error("✖ dist/index.html غير موجود — نفّذ vite build أولًا.");
  process.exit(1);
}
const target = resolve(process.cwd(), "neon-cloud.html");
copyFileSync(distFile, target);
console.log(`✔ neon-cloud.html updated (${(statSync(target).size / 1024 / 1024).toFixed(2)} MB)`);

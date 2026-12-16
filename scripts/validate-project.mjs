#!/usr/bin/env node
/**
 * NEON CLOUD — static project validation (بدون إنترنت وبدون أي اعتماديات إضافية).
 *
 * يتحقق من:
 *  - صحة مسارات import المحلية (نسبية و @/...) وأن كل ملف مستورد موجود فعلًا.
 *  - عدم وجود Circular Dependencies بين وحدات src.
 *  - وجود cascade الأنماط: main.css يستورد كل ملفات CSS الأخرى و @import tailwindcss.
 *  - نقطة الدخول index.html → src/main.tsx → styles/main.css.
 *  - إعداد Vite (base = /neon-cloud/ + alias @ → src).
 *  - إعداد Firebase (نفس المشروع/المفاتيح، تهيئة واحدة فقط، بلا أسرار إدارية).
 *  - مجموعات Firestore المستخدمة (users, keys, blacklist, logs, messages, settings).
 *  - ملفات المستويات 1–42 مستقلة ومستوردة كلها في data/levels/index.ts.
 *  - وجود Workflow النشر وإعداداته الحرجة.
 *
 * الاستخدام: npm run validate
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const checks = [];
const info = [];
const errors = [];

const ok = (label, extra = "") => checks.push(extra ? `${label} (${extra})` : label);
const fail = (message) => errors.push(message);
const toPosix = (p) => p.split(sep).join("/");
const rel = (p) => toPosix(relative(ROOT, p));
const read = (p) => readFileSync(p, "utf8");
const isFile = (p) => existsSync(p) && statSync(p).isFile();

function walk(dir, predicate) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return walk(full, predicate);
    return predicate(full) ? [full] : [];
  });
}

/* ------------------------------------------------------------------ */
/* 1) جمع الملفات */
/* ------------------------------------------------------------------ */
const codeFiles = walk(SRC, (f) => /\.(ts|tsx)$/.test(f));
const cssFiles = walk(SRC, (f) => f.endsWith(".css"));
if (codeFiles.length === 0) fail("No TypeScript/TSX sources found under src/");
ok(`Source files scanned: ${codeFiles.length} code + ${cssFiles.length} CSS`);

/* ------------------------------------------------------------------ */
/* 2) الواردات المحلية + الرسم البياني للاعتماديات + الدورات */
/* ------------------------------------------------------------------ */
const MODULE_EXTS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".css"];

function resolveLocal(fromFile, spec) {
  if (!spec.startsWith(".") && !spec.startsWith("@/")) return { external: true };
  const base = spec.startsWith("@/") ? join(SRC, spec.slice(2)) : resolve(dirname(fromFile), spec);
  // ملاحظة: أسماء مثل blacklist.repository.ts تجعل extname(base) = ".repository"؛
  // لذلك نجرّب دائمًا إضافة الامتدادات بدل الاعتماد على extname فقط.
  const candidates = [
    base,
    ...MODULE_EXTS.map((ext) => base + ext),
    join(base, "index.ts"),
    join(base, "index.tsx"),
    join(base, "index.js"),
  ];
  for (const candidate of candidates) {
    if (isFile(candidate)) return { file: candidate };
  }
  return { missing: true };
}

let localImports = 0;
const graph = new Map(); // module -> Set<module>
const missingBefore = errors.length;

for (const file of codeFiles) {
  const text = read(file);
  const specs = new Set();
  for (const match of text.matchAll(/\bfrom\s*["']([^"']+)["']/g)) specs.add(match[1]);
  for (const match of text.matchAll(/^\s*import\s*["']([^"']+)["']/gm)) specs.add(match[1]);
  for (const spec of specs) {
    const resolved = resolveLocal(file, spec);
    if (resolved.external) continue;
    localImports += 1;
    if (resolved.missing) {
      fail(`${rel(file)} → cannot resolve import "${spec}"`);
      continue;
    }
    if (/\.(ts|tsx)$/.test(resolved.file)) {
      if (!graph.has(file)) graph.set(file, new Set());
      graph.get(file).add(resolved.file);
    }
  }
}
if (errors.length === missingBefore) ok("All local imports resolve to existing files", `${localImports} imports`);

function findCycles(directedGraph) {
  const state = new Map(); // 0/undefined = new, 1 = in stack, 2 = done
  const stack = [];
  const cycles = [];
  const visit = (node) => {
    state.set(node, 1);
    stack.push(node);
    for (const next of directedGraph.get(node) || []) {
      const nextState = state.get(next) || 0;
      if (nextState === 0) visit(next);
      else if (nextState === 1) {
        const start = stack.indexOf(next);
        if (start !== -1) cycles.push([...stack.slice(start), next].map(rel).join(" → "));
      }
    }
    stack.pop();
    state.set(node, 2);
  };
  for (const node of directedGraph.keys()) {
    if ((state.get(node) || 0) === 0) visit(node);
  }
  return cycles;
}

const cycles = findCycles(graph);
if (cycles.length) cycles.forEach((cycle) => fail(`Circular dependency: ${cycle}`));
else ok("No circular dependencies between source modules", `${graph.size} modules`);

/* ------------------------------------------------------------------ */
/* 3) الأنماط (CSS) */
/* ------------------------------------------------------------------ */
if (cssFiles.length < 2) fail("Styles must be split into modular CSS files under src/styles/");

for (const file of cssFiles) {
  const text = read(file);
  for (const match of text.matchAll(/@import\s+(?:url\()?\s*["']([^"']+)["']/g)) {
    const spec = match[1];
    if (spec.startsWith(".")) {
      const target = resolve(dirname(file), spec);
      if (!isFile(target)) fail(`${rel(file)} → missing CSS import "${spec}"`);
    }
  }
  for (const match of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
    const url = match[1].trim();
    if (/^(data:|https?:|#)/.test(url)) continue;
    const target = resolve(dirname(file), url);
    if (!isFile(target)) fail(`${rel(file)} → missing local asset "${url}"`);
  }
}

const mainCss = join(SRC, "styles/main.css");
if (isFile(mainCss)) {
  const text = read(mainCss);
  if (!/@import\s+["']tailwindcss["']/.test(text)) fail("src/styles/main.css must import tailwindcss");
  const imported = new Set(
    [...text.matchAll(/@import\s+["']\.\/([^"']+)["']/g)].map((m) => join(SRC, "styles", m[1]))
  );
  const orphans = cssFiles.filter((file) => file !== mainCss && !imported.has(file));
  if (orphans.length) fail(`CSS files not imported by main.css: ${orphans.map(rel).join(", ")}`);
  else ok("CSS cascade: main.css imports every stylesheet", `${cssFiles.length} CSS files`);
} else {
  fail("Missing src/styles/main.css");
}

/* ------------------------------------------------------------------ */
/* 4) نقطة الدخول والإعدادات */
/* ------------------------------------------------------------------ */
const indexHtml = join(ROOT, "index.html");
if (isFile(indexHtml)) {
  const text = read(indexHtml);
  if (!text.includes('id="root"')) fail('index.html is missing <div id="root">');
  if (!text.includes("/src/main.tsx")) fail("index.html does not load /src/main.tsx");
  if (!/lang="ar"/.test(text) || !/dir="rtl"/.test(text)) fail("index.html must keep lang=ar and dir=rtl");
  ok("index.html entry (#root, /src/main.tsx, RTL) present");
} else fail("Missing index.html");

const mainTsx = join(SRC, "main.tsx");
if (isFile(mainTsx)) {
  const text = read(mainTsx);
  if (!text.includes("./styles/main.css")) fail("src/main.tsx must import ./styles/main.css");
  if (!text.includes("<App")) fail("src/main.tsx must render <App />");
  else ok("src/main.tsx mounts App and imports the style entry");
} else fail("Missing src/main.tsx");

const viteConfig = join(ROOT, "vite.config.js");
if (isFile(viteConfig)) {
  const text = read(viteConfig);
  if (!text.includes("/neon-cloud/")) fail('vite.config.js must keep base "/neon-cloud/"');
  if (!text.includes('"@": path.resolve(__dirname, "src")')) fail('vite.config.js must keep alias "@" → src');
  if (existsSync(join(ROOT, "vite.config.ts"))) fail("Remove vite.config.ts — only vite.config.js must exist");
  ok("Vite config: base /neon-cloud/ and alias @ → src");
} else fail("Missing vite.config.js");

/* package.json */
const pkg = JSON.parse(read(join(ROOT, "package.json")));
for (const script of ["dev", "build", "preview", "validate"]) {
  if (!pkg.scripts?.[script]) fail(`package.json is missing script: ${script}`);
}
const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
for (const dep of [
  "react",
  "react-dom",
  "firebase",
  "lucide-react",
  "vite",
  "typescript",
  "@vitejs/plugin-react",
  "@tailwindcss/vite",
  "tailwindcss",
  "vite-plugin-singlefile",
]) {
  if (!allDeps[dep]) fail(`package.json is missing dependency: ${dep}`);
}
if (JSON.stringify(pkg).includes("playwright")) fail("playwright must not be part of the project dependencies");
ok("package.json scripts and dependencies verified");

/* ------------------------------------------------------------------ */
/* 5) Firebase (المشروع والبيانات كما هي) */
/* ------------------------------------------------------------------ */
const firebaseFile = join(SRC, "config/firebase.ts");
if (isFile(firebaseFile)) {
  const text = read(firebaseFile);
  const requiredConfig = [
    'apiKey: "AIzaSyAwJmYRfk4RwN4rGVUBgoSFV-Q6QvRTGp4"',
    'authDomain: "neon-cloud-25a57.firebaseapp.com"',
    'projectId: "neon-cloud-25a57"',
    'storageBucket: "neon-cloud-25a57.firebasestorage.app"',
    'messagingSenderId: "1062124951949"',
    'appId: "1:1062124951949:web:132561d10869dc66a685c4"',
    'measurementId: "G-5Y2CCVN1CG"',
  ];
  for (const line of requiredConfig) {
    if (!text.includes(line)) fail(`Firebase config changed or missing: ${line}`);
  }
  if (/private_key|serviceAccount|client_secret/i.test(text)) {
    fail("Firebase Admin secrets must never be embedded in the frontend");
  }
  ok("Firebase project neon-cloud-25a57 preserved (same web config)");
} else fail("Missing src/config/firebase.ts");

let allCode = "";
for (const file of codeFiles) allCode += read(file) + "\n";

const countOf = (re) => (allCode.match(re) || []).length;
if (countOf(/\binitializeApp\s*\(/g) !== 1) fail("initializeApp() must be called exactly once in the project");
if (countOf(/\binitializeAuth\s*\(/g) > 1) fail("initializeAuth() must not be called more than once");
if (countOf(/\binitializeFirestore\s*\(/g) > 1) fail("initializeFirestore() must not be called more than once");
ok("Single Firebase initialization (no duplicate app instances)");

const collections = new Set();
for (const file of codeFiles) {
  const text = read(file);
  for (const match of text.matchAll(/collection\(\s*db\s*,\s*["'`]([A-Za-z_]+)["'`]/g)) collections.add(match[1]);
  for (const match of text.matchAll(/doc\(\s*db\s*,\s*["'`]([A-Za-z_]+)["'`]/g)) collections.add(match[1]);
}
for (const expected of ["users", "keys", "blacklist", "logs", "messages", "settings"]) {
  if (!collections.has(expected)) fail(`Firestore collection "${expected}" is no longer referenced as before`);
}
info.push(`Firestore collections in use: ${[...collections].sort().join(", ")}`);

/* ------------------------------------------------------------------ */
/* 6) بيانات المستويات 1–42 */
/* ------------------------------------------------------------------ */
const levelsDir = join(SRC, "data/levels");
const levelFiles = walk(levelsDir, (f) => /level-\d{2}\.ts$/.test(f));
if (levelFiles.length !== 42) fail(`Expected 42 level modules, found ${levelFiles.length}`);

const levelsIndex = join(levelsDir, "index.ts");
const levelsIndexText = isFile(levelsIndex) ? read(levelsIndex) : "";
let lessonCount = 0;
let questionCount = 0;
let codeAnswerCount = 0;

for (let n = 1; n <= 42; n += 1) {
  const id = String(n).padStart(2, "0");
  const file = join(levelsDir, `level-${id}.ts`);
  if (!isFile(file)) {
    fail(`Missing level module: src/data/levels/level-${id}.ts`);
    continue;
  }
  const text = read(file);
  if (!new RegExp(`export default level${id}`).test(text)) fail(`level-${id}.ts must default-export level${id}`);
  if (!levelsIndexText.includes(`from "./level-${id}"`)) fail(`data/levels/index.ts does not import level-${id}.ts`);
  const lessonsHere = (text.match(/"title":/g) || []).length - 1;
  const questionsHere = (text.match(/"q":/g) || []).length;
  if (lessonsHere < 1) fail(`level-${id}.ts has no lessons`);
  if (questionsHere < 1) fail(`level-${id}.ts has no questions`);
  lessonCount += lessonsHere;
  questionCount += questionsHere;
  codeAnswerCount += (text.match(/"code": true/g) || []).length;
}
if (levelFiles.length === 42) {
  ok("Level content: 42 independent modules, all imported by data/levels/index.ts");
  info.push(`Level content totals: ${lessonCount} lessons · ${questionCount} questions · ${codeAnswerCount} code answers`);
}

/* ------------------------------------------------------------------ */
/* 7) Workflow النشر + ملفات التسليم */
/* ------------------------------------------------------------------ */
const workflow = join(ROOT, ".github/workflows/deploy.yml");
if (isFile(workflow)) {
  const text = read(workflow);
  const requiredTokens = [
    "actions/checkout@v7",
    "actions/setup-node@v7",
    'node-version: "24"',
    "npm ci",
    "npm run build",
    "npm run validate",
    "actions/configure-pages@v6",
    "actions/upload-pages-artifact@v5",
    "path: dist",
    "actions/deploy-pages@v5",
    "workflow_dispatch",
    "branches: [main, master]",
    "pages: write",
    "id-token: write",
    "name: github-pages",
    "dist/index.html is missing",
  ];
  for (const token of requiredTokens) {
    if (!text.includes(token)) fail(`Workflow .github/workflows/deploy.yml is missing: ${token}`);
  }
  if (/node-version:\s*["']?20\b/.test(text)) fail("Workflow must not use the deprecated Node 20 runtime");
  ok("GitHub Actions workflow: npm ci → validate → build → verify dist → upload artifact → deploy");
} else fail("Missing .github/workflows/deploy.yml");

if (!isFile(join(ROOT, "GITHUB-UPLOAD-GUIDE.md"))) fail("Missing GITHUB-UPLOAD-GUIDE.md");
if (!isFile(join(ROOT, "README.md"))) fail("Missing README.md");
if (!existsSync(join(ROOT, ".gitignore"))) fail("Missing .gitignore");
else {
  const ignore = read(join(ROOT, ".gitignore"));
  if (!/node_modules/.test(ignore)) fail(".gitignore must ignore node_modules");
  if (!/^dist\/$/m.test(ignore)) fail(".gitignore must ignore dist/");
}

info.push("Icons: lucide-react (bundled SVG) · Fonts: Google Fonts CDN · Favicon: inline data URI — no external local images to lose");

/* ------------------------------------------------------------------ */
/* النتيجة */
/* ------------------------------------------------------------------ */
console.log("\n=== NEON CLOUD — Project validation ===");
for (const line of checks) console.log(`  ✓ ${line}`);
for (const line of info) console.log(`  • ${line}`);
if (errors.length) {
  console.error(`\n✗ ${errors.length} error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  console.error("\nRESULT: FAILED");
  process.exit(1);
}
console.log(`\nRESULT: PASSED — ${checks.length} checks, 0 missing imports, 0 circular dependencies\n`);

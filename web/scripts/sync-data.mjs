import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dest = resolve(here, "..", "src", "data", "questions.json");

// 1) Lokal repo: web/scripts/../../questions.json
// 2) Docker build (root context): /app/scripts/../questions.json
const candidates = [
  resolve(here, "..", "..", "questions.json"),
  resolve(here, "..", "questions.json"),
];

const src = candidates.find((p) => existsSync(p));

if (!src) {
  console.warn("[sync-data] questions.json tapılmadı, mövcud src/data/questions.json istifadə olunur.");
  process.exit(0);
}

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log(`[sync-data] ${src} → src/data/questions.json kopyalandı.`);

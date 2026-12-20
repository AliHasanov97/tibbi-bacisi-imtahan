import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, "..", "..", "questions.json");
const dest = resolve(here, "..", "src", "data", "questions.json");

if (!existsSync(src)) {
  console.warn("[sync-data] ../questions.json tapılmadı, mövcud data istifadə olunur.");
  process.exit(0);
}

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log("[sync-data] questions.json → src/data/questions.json kopyalandı.");

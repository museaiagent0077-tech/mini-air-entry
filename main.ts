// Apakah Semua Air Sama? — make.fun Mini entry.
// Menulis satu baris jawaban dalam Bahasa Indonesia ke output/entry.txt:
// apakah semua air sama, dan kenapa?
// Gate: UTF-8 text, 1-140 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Tidak. Air keran, air hujan, dan air matamu beda rasa — yang sama cuma namanya, sisanya tergantung dari mana ia datang.";

const MAX_CHARS = 140;

function main(): void {
  if (!ENTRY || !ENTRY.trim()) {
    throw new Error("entry is empty or only whitespace");
  }
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
}

main();

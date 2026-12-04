import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type FileEntry = { path: string; bytes: number; sha256: string };

function listFiles(dir: string, base: string): string[] {
  const out: string[] = [];
  const entries = readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const e of entries) {
    const full = join(dir, e.name);
    const rel = base ? base + "/" + e.name : e.name;
    if (e.isDirectory()) {
      out.push(...listFiles(full, rel));
    } else if (e.isFile()) {
      out.push(rel);
    }
  }
  return out;
}

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
  // Grader runs `node /bot/main.ts` with cwd `/`, so resolve game/ from this file's location, never from cwd.
  const here = fileURLToPath(new URL(".", import.meta.url));
  const srcDir = join(here, "game");
  const destDir = join(outDir, "game");
  mkdirSync(destDir, { recursive: true });
  cpSync(srcDir, destDir, { recursive: true });
  const files: FileEntry[] = [];
  const relPaths = listFiles(destDir, "").sort();
  for (const rel of relPaths) {
    const buf = readFileSync(join(destDir, rel));
    const hash = createHash("sha256").update(buf).digest("hex");
    files.push({ path: "game/" + rel, bytes: buf.length, sha256: hash });
  }
  const dossier = {
    schema: "word-brew/dossier/v1",
    title: "Word Brew — Anagram Alchemy",
    description:
      "A 90-second anagram word game: brew English words from 7 cauldron letters. Combos, a golden letter, hints and distill keep every round tense.",
    rules:
      "90 seconds. Words of 3+ letters from the 7 cauldron letters, each letter used at most as often as it appears. Length x 10 points; 7-letter word +50 Perfect Brew. Consecutive words sharing a letter raise the combo multiplier x2 up to x5. Words using the golden letter score double. Hint (max 3, -15 points) reveals an unfound word. Distill (max 2, -20 points) swaps one cauldron letter for a new one.",
    files,
    game: "game/index.html",
  };
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n", "utf8");
  // Sanity: output must exist
  if (!existsSync(join(outDir, "dossier.json")) || !existsSync(join(destDir, "index.html"))) {
    throw new Error("output incomplete");
  }
  void statSync(join(destDir, "index.html"));
}

main();

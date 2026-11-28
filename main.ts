// FridayFinds entry program (Node 22, standard library only).
//
// It hands the static site in: copy this repository's app/ and
// screenshots/ into the output directory and write dossier.json there
// with buildDossier from the vendored make.fun library. The library file
// under vendor/ is the kit's copy, unchanged.
//
// Run locally to check the hand-in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);

// Fail-fast validation of the finished output directory. Throws with a
// clear message naming the offending file when anything is missing or
// oversized, so a broken hand-in never slips through silently.
function validateOutput(dir: string): void {
  const indexPath = join(dir, "app", "index.html");
  if (!existsSync(indexPath)) {
    throw new Error(`output validation failed: missing app/index.html in ${dir}`);
  }
  const shotsDir = join(dir, "screenshots");
  const shots = existsSync(shotsDir) ? readdirSync(shotsDir) : [];
  if (shots.length !== 4) {
    throw new Error(
      `output validation failed: expected 4 files in screenshots/, found ${shots.length}`
    );
  }
  for (const shot of shots) {
    const size = statSync(join(shotsDir, shot)).size;
    if (size >= 262144) {
      throw new Error(
        `output validation failed: screenshot ${shot} is ${size} bytes, exceeds the 262144 byte limit`
      );
    }
  }
  const dossierPath = join(dir, "dossier.json");
  if (!existsSync(dossierPath)) {
    throw new Error(`output validation failed: missing dossier.json in ${dir}`);
  }
  try {
    JSON.parse(readFileSync(dossierPath, "utf8"));
  } catch (err) {
    throw new Error(
      `output validation failed: dossier.json is not valid JSON: ${(err as Error).message}`
    );
  }
  const appFiles = readdirSync(join(dir, "app")).length;
  console.log(
    `output validated: app files=${appFiles}, screenshots=${shots.length}, dossier.json bytes=${statSync(dossierPath).size}`
  );
}

validateOutput(outputDir);

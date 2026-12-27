import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXTENSION_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(EXTENSION_DIR, "dist");

async function buildTarget(targetName, manifestFile) {
  const outDir = path.join(DIST_DIR, targetName);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await cp(path.join(EXTENSION_DIR, manifestFile), path.join(outDir, "manifest.json"));
  await cp(path.join(EXTENSION_DIR, "src"), path.join(outDir, "src"), { recursive: true });
  await cp(path.join(EXTENSION_DIR, "rulesets"), path.join(outDir, "rulesets"), { recursive: true });
  console.log(`[package] built ${path.relative(EXTENSION_DIR, outDir)}`);
}

async function main() {
  await buildTarget("chromium", "manifest.chromium.json");
  await buildTarget("firefox", "manifest.firefox.json");
}

main().catch((err) => {
  console.error("[package] failed:", err);
  process.exitCode = 1;
});

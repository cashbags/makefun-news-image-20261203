// scripts/capture.mjs — render design.html in a real Chromium and save a
// 1024x1024 PNG screenshot as entry.png in this repository's root.
// Run from the repo root:  node scripts/capture.mjs
// Needs playwright-core on NODE_PATH and a Playwright Chromium under
// ~/.cache/ms-playwright. No network is used; the page is loaded from disk.
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const HTML = join(ROOT, "design.html");
const OUT = join(ROOT, "entry.png");

function locateChromium() {
  const base = join(homedir(), ".cache", "ms-playwright");
  if (!existsSync(base)) return null;
  for (const dir of readdirSync(base)) {
    if (!dir.startsWith("chromium-")) continue;
    for (const sub of ["chrome-linux64", "chrome-linux"]) {
      const candidate = join(base, dir, sub, "chrome");
      if (existsSync(candidate)) return candidate;
    }
  }
  return null;
}

const executablePath = locateChromium();
if (!executablePath) {
  console.error("capture: no Playwright Chromium found under ~/.cache/ms-playwright");
  process.exit(1);
}

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto("file://" + HTML, { waitUntil: "load" });
await page.waitForTimeout(500);
await page.screenshot({ path: OUT });
await browser.close();
console.log("capture: wrote " + OUT);

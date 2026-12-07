// Images for the Notion copy of the guidelines (guidelines.md): PNG logos and crops of guidelines.html.
// Run export.mjs first (guidelines.html shows its output), then:
//   node design/builder-story/export-notion.mjs
// Import into Notion: zip guidelines.md with the export/ images it links to, then Import → Text & Markdown.
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = import.meta.dirname;
const OUT = path.join(DIR, "export/notion");
fs.mkdirSync(OUT, { recursive: true });

for (const f of fs.readdirSync(path.join(DIR, "logo"))) {
  const height = f.startsWith("avatar") ? 400 : f.startsWith("mark") ? 256 : 240;
  await sharp(path.join(DIR, "logo", f), { density: 600 }).resize({ height }).png().toFile(path.join(OUT, f.replace(".svg", ".png")));
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
await page.goto(`file://${DIR}/guidelines.html`);
await page.waitForTimeout(3000);
const shots = {
  construction: "#logo .grid.g2 > .card",
  lockups: "#logo .grid.g3",
  avatars: "#logo .grid.g4 >> nth=0",
  misuse: "#logo .grid.g4 >> nth=1",
  colours: "#colour .grid.g4",
  "colour-ratio": "#colour .ratio",
  type: "#type .grid.g2",
};
for (const [name, selector] of Object.entries(shots)) await page.locator(selector).screenshot({ path: path.join(OUT, `${name}.png`) });
await browser.close();
console.log(`Notion images: ${OUT}`);

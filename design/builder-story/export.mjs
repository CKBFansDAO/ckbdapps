// Renders Builder Story assets at their exact pixel sizes, from templates/render.html and templates/stories.js.
//   node design/builder-story/export.mjs        brand assets + every story
//   node design/builder-story/export.mjs 02     brand assets + story No. 02 only
// Writes export/ (PNG for social posts) and content/stories/<slug>/cover-{en,zh}.webp (the share image on ckbdapps).
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import sharp from "sharp";

const DIR = import.meta.dirname;
const OUT = path.join(DIR, "export");
const CONTENT = path.join(DIR, "../../content/stories");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(DIR, "templates/stories.js"), "utf8"), ctx);
const STORIES = ctx.window.STORIES;
const only = process.argv[2];
const THEMES = ["paper", "ink", "red"];
const SIZES = { cover: [1600, 900], portrait: [1080, 1350], quote: [1080, 1080], "banner-x": [1500, 500], "banner-linkedin": [1584, 396] };

const jobs = [
  { file: "brand/banner-x.png", q: { f: "banner-x" } },
  { file: "brand/banner-linkedin.png", q: { f: "banner-linkedin" } },
];
const covers = [];
for (const [no, s] of Object.entries(STORIES)) {
  if (only && only !== no) continue;
  const dir = `${no}-${s.slug}`;
  for (const lang of ["en", "zh"]) {
    jobs.push({ file: `${dir}/cover-${lang}.png`, q: { f: "cover", s: no, lang } });
    jobs.push({ file: `${dir}/portrait-${lang}.png`, q: { f: "portrait", s: no, lang } });
    s.quotes.forEach((_, i) => jobs.push({ file: `${dir}/quote-${i + 1}-${lang}.png`, q: { f: "quote", s: no, lang, q: i, theme: THEMES[i % 3] } }));
    // The story's share image on ckbdapps, next to its Markdown. A Chinese cover only when the story has zh.md.
    const story = path.join(CONTENT, s.slug);
    if (fs.existsSync(path.join(story, "en.md")) && (lang === "en" || fs.existsSync(path.join(story, "zh.md"))))
      covers.push({ from: `${dir}/cover-${lang}.png`, to: path.join(story, `cover-${lang}.webp`) });
  }
}

fs.mkdirSync(path.join(OUT, "brand"), { recursive: true });
for (const n of ["avatar-paper", "avatar-ink", "avatar-red"]) {
  await sharp(path.join(DIR, "logo", `${n}.svg`)).resize(800, 800).png().toFile(path.join(OUT, "brand", `${n}.png`));
}
const browser = await chromium.launch();
for (const { file, q } of jobs) {
  const [width, height] = SIZES[q.f];
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`file://${DIR}/templates/render.html?${new URLSearchParams(q)}`);
  await page.waitForFunction(() => document.title === "ready", null, { timeout: 30000 });
  await page.waitForTimeout(300);
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  await page.locator(".art").screenshot({ path: path.join(OUT, file) });
  await page.close();
  console.log(file);
}
await browser.close();
for (const { from, to } of covers) {
  await sharp(path.join(OUT, from)).webp({ quality: 90 }).toFile(to);
  console.log(path.relative(process.cwd(), to));
}

// Phone-size screenshots, one screen at a time, for close review.
// Usage: node scripts/phone-views.mjs <path> <screens> [outDir]
import { chromium, devices } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const path = process.argv[2] ?? "/";
const screens = Number(process.argv[3] ?? 3);
const out = process.argv[4] ?? "screenshots/phone-views";
const base = process.env.BASE_URL ?? "http://localhost:3000";

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices["iPhone 14"], reducedMotion: "reduce" });
const page = await ctx.newPage();
await page.goto(base + path, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const h = page.viewportSize().height;
const name = path === "/" ? "home" : path.replaceAll("/", "-").replace(/^-/, "");
for (let i = 0; i < screens; i++) {
  await page.evaluate((y) => window.scrollTo(0, y), i * h);
  await page.waitForTimeout(150);
  const file = `${out}/${name}-${i + 1}.png`;
  await page.screenshot({ path: file });
  console.log(file);
}
await browser.close();

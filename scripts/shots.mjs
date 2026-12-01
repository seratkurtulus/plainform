// Full-page screenshots of every page at phone and desktop size.
// Usage: node scripts/shots.mjs [baseUrl] [outDir]
import { chromium, devices } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "screenshots";
const pages = ["/", "/shop", "/products/niacinamide-5", "/products/daily-three", "/method", "/brand"];
const sizes = {
  phone: { ...devices["iPhone 14"] },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, opts] of Object.entries(sizes)) {
  const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const file = `${out}/${name}${path === "/" ? "-home" : path.replaceAll("/", "-")}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(`${file}${overflow > 0 ? `  !! horizontal overflow ${overflow}px` : ""}`);
  }
  await ctx.close();
}
await browser.close();

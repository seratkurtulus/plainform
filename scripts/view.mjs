// One screenshot of the visible screen. Usage: node scripts/view.mjs <path> <width> <height> <scrollY> <file>
import { chromium } from "@playwright/test";
const [path = "/", w = "1440", h = "900", y = "0", file = "screenshots/view.png"] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, reducedMotion: "reduce" });
await page.goto((process.env.BASE_URL ?? "http://localhost:3000") + path, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.evaluate((v) => window.scrollTo(0, v), +y);
await page.waitForTimeout(200);
await page.screenshot({ path: file });
await browser.close();
console.log(file);

// Phone review: key screens and states at iPhone 14 size, plus a sideways-scroll sweep on small and large phones.
// Usage: node scripts/phone-audit.mjs [baseUrl]
import { chromium, devices } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const out = "screenshots/phone-audit";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();

// 1) Sideways scroll and tiny text on three phone sizes
const PAGES = ["/", "/shop", "/products/niacinamide-5", "/products/daily-three", "/method", "/brand", "/checkout/success", "/checkout/failed"];
for (const name of ["iPhone SE", "iPhone 14", "Pixel 7"]) {
  const ctx = await browser.newContext({ ...devices[name], browserName: undefined, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => {
      const vw = Math.min(window.innerWidth, window.screen.width);
      const wide = [...document.querySelectorAll("body *")]
        .filter((el) => {
          const b = el.getBoundingClientRect();
          if (b.width === 0 || b.right <= vw + 1) return false;
          // ignore things inside a horizontal scroller on purpose
          for (let a = el.parentElement; a; a = a.parentElement) {
            const s = getComputedStyle(a);
            if (s.overflowX === "auto" || s.overflowX === "scroll" || s.overflowX === "hidden" || s.overflowX === "clip") return false;
          }
          return true;
        })
        .slice(0, 3)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
      const tiny = [...document.querySelectorAll("main p, main li, main a, main button, main span, main dd")]
        .filter((el) => el.childElementCount === 0 && el.textContent.trim().length > 3 && el.getBoundingClientRect().width > 0)
        .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 11).length;
      return { overflow: Math.max(document.documentElement.scrollWidth, window.innerWidth) - vw, wide, tiny };
    });
    if (r.overflow > 0 || r.wide.length || r.tiny > 0)
      console.log(`${name.padEnd(9)} ${p.padEnd(26)} overflow=${r.overflow} tiny-text=${r.tiny} ${r.wide.join(" ")}`);
  }
  await ctx.close();
}
console.log("sweep done");

// 2) Screens and states at iPhone 14
const ctx = await browser.newContext({ ...devices["iPhone 14"], reducedMotion: "reduce" });
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `${out}/${n}.png` });

await page.goto(base + "/", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Open menu" }).click();
await page.waitForTimeout(400);
await shot("01-menu-open");

await page.goto(base + "/shop", { waitUntil: "networkidle" });
await shot("02-shop-top");
await page.evaluate(() => window.scrollTo(0, 700));
await page.waitForTimeout(300);
await shot("03-shop-scrolled");

await page.goto(base + "/products/niacinamide-5", { waitUntil: "networkidle" });
await page.locator("h1").scrollIntoViewIfNeeded();
await page.evaluate(() => window.scrollBy(0, -120));
await shot("04-pdp-buybox");
await page.getByText("Full ingredients").click();
await page.getByText("Full ingredients").scrollIntoViewIfNeeded();
await shot("05-pdp-accordion");

await page.getByTestId("pdp-add").click();
await page.waitForTimeout(600);
await shot("06-bag-open");

await page.goto(base + "/brand", { waitUntil: "networkidle" });
await shot("07-brand-top");
await page.getByRole("heading", { name: "Colour" }).scrollIntoViewIfNeeded();
await shot("08-brand-colour");
await page.getByRole("heading", { name: "Packaging" }).scrollIntoViewIfNeeded();
await shot("09-brand-packaging");

await page.goto(base + "/", { waitUntil: "networkidle" });
await page.locator("#read-the-label").scrollIntoViewIfNeeded();
await shot("10-home-label");
await page.getByText("What's on the shelf now.").scrollIntoViewIfNeeded();
await shot("11-home-batchlog");

await browser.close();
console.log("screens saved to", out);

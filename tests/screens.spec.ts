import { test } from "@playwright/test";

// Not a pass/fail check: saves a full-page screenshot of every page at phone and
// desktop size, so a reviewer can look at the whole store from the CI artifacts.
const PAGES = ["/", "/shop", "/products/niacinamide-5", "/products/daily-three", "/method", "/brand"];

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const path of PAGES) {
  test(`screenshot ${path}`, async ({ page }, info) => {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const name = path === "/" ? "home" : path.slice(1).replaceAll("/", "-");
    await page.screenshot({ path: `screenshots/${info.project.name}/${name}.png`, fullPage: true });
  });
}

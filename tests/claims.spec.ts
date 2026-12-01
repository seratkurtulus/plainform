import { test, expect } from "@playwright/test";
import { BANNED_CLAIM_WORDS, products } from "../lib/products";

// The rule: product copy may describe how skin looks and feels, never treat a condition.
// Pages that *quote* the banned words on purpose (/method, /brand) are not scanned.

const pattern = new RegExp(`\\b(${BANNED_CLAIM_WORDS.map((w) => w.replace(/[-]/g, "\\-")).join("|")})\\b`, "i");

test.describe("claims rule", () => {
  test.skip(({ isMobile }) => isMobile, "copy is the same on every device");

  for (const p of products) {
    test(`${p.code} copy uses cosmetic claims only`, () => {
      const copy = [p.name, p.tagline, p.description, p.howToUse, p.wontDo, p.texture].join(" \n ");
      const hit = copy.match(pattern);
      expect(hit?.[0], `"${hit?.[0]}" in ${p.code} copy`).toBeUndefined();
    });
  }

  const pages = ["/", "/shop", ...products.map((p) => `/products/${p.slug}`)];
  for (const path of pages) {
    test(`rendered page ${path} has no banned claim words`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("main").innerText();
      const hit = text.match(pattern);
      expect(hit?.[0], `"${hit?.[0]}" on ${path}`).toBeUndefined();
    });
  }
});

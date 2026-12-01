// End-to-end sandbox order: bag -> iyzico hosted form -> test card -> our thank-you page.
// Usage: node scripts/iyzico-pay.mjs [baseUrl] [cardNumber]
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const card = process.argv[3] ?? "5400010000000004"; // iyzico sandbox: non-Turkish credit card

await mkdir("screenshots/iyzico", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const shot = (n) => page.screenshot({ path: `screenshots/iyzico/${n}.png` });

await page.goto(`${base}/products/niacinamide-5`);
await page.getByTestId("pdp-add").click();
await page.getByTestId("checkout-button").click();
await page.waitForURL(/iyzipay\.com/, { timeout: 30000 });
await page.waitForLoadState("networkidle");
await page.fill("#ccname", "Test Buyer");
await page.locator("#ccnumber").pressSequentially(card, { delay: 20 });
await page.locator("#ccexp").pressSequentially("1230", { delay: 20 });
await page.locator("#cccvc").pressSequentially("123", { delay: 20 });
await page.waitForTimeout(1500);
await shot("2-filled");

const warning = await page
  .locator("text=/can not pay|cannot pay|invalid|geçersiz/i")
  .first()
  .textContent({ timeout: 1000 })
  .catch(() => null);
if (warning) console.log("form says:", warning.trim());

await page.click("#iyz-payment-button", { timeout: 8000 });
await page.waitForURL((u) => !u.hostname.includes("sandbox-cpp.iyzipay.com"), { timeout: 60000 }).catch(() => {});
await page.waitForLoadState("networkidle").catch(() => {});
await page.waitForTimeout(1500);
console.log("after pay:", page.url().replace(/token=[^&]+/, "token=…"));
await shot("3-after-pay");
console.log("h1:", (await page.locator("h1").first().textContent().catch(() => ""))?.trim());
await browser.close();

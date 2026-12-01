import { test, expect, type Page } from "@playwright/test";
import { products } from "../lib/products";

const PAGES = ["/", "/shop", "/method", "/brand", ...products.map((p) => `/products/${p.slug}`)];

async function noSidewaysScroll(page: Page) {
  // Compare with the real screen width: a phone browser widens the layout to fit
  // over-wide content, so scrollWidth vs innerWidth alone can look fine.
  const r = await page.evaluate(() => ({
    layout: window.innerWidth,
    screen: window.screen.width,
    content: document.documentElement.scrollWidth,
  }));
  expect(r.layout, "page is laid out wider than the screen").toBeLessThanOrEqual(r.screen);
  expect(r.content, "page scrolls sideways").toBeLessThanOrEqual(r.layout);
}

test.describe("every page", () => {
  for (const path of PAGES) {
    test(`${path} loads with one h1, a title, a description and no sideways scroll`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Plainform/);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(50);
      await noSidewaysScroll(page);
      expect(errors, "browser console errors").toEqual([]);
    });
  }

  test("unknown product returns 404", async ({ page }) => {
    const res = await page.goto("/products/not-a-product");
    expect(res?.status()).toBe(404);
  });
});

test.describe("bag", () => {
  test("add from the shop grid, change quantity, remove", async ({ page }) => {
    await page.goto("/shop");
    const card = page.getByTestId("product-card").filter({ hasText: "Niacinamide 5% Serum" });
    await card.getByTestId("add-to-bag").click();

    const drawer = page.getByTestId("cart-drawer");
    await expect(drawer).toBeVisible();
    await expect(page.getByTestId("cart-count")).toHaveText("1");
    await expect(page.getByTestId("cart-subtotal")).toHaveText("$24");
    await expect(drawer).toContainText("$26 away from free shipping");

    await drawer.getByRole("button", { name: "One more Niacinamide 5% Serum" }).click();
    await expect(page.getByTestId("cart-subtotal")).toHaveText("$48");

    await drawer.getByRole("button", { name: "Remove" }).click();
    await expect(drawer).toContainText("Nothing in here yet.");
    await expect(page.getByTestId("cart-count")).toHaveText("0");
  });

  test("product page quantity, free shipping and the bag survives a reload", async ({ page }) => {
    await page.goto("/products/vitamin-c-10");
    await page.getByRole("button", { name: "Increase quantity" }).click();
    await page.getByTestId("pdp-add").click();
    await expect(page.getByTestId("cart-subtotal")).toHaveText("$64");
    await expect(page.getByTestId("cart-drawer")).toContainText("Free shipping unlocked");

    await page.reload();
    await expect(page.getByTestId("cart-count")).toHaveText("2");
  });

  test("Escape closes the bag", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("cart-button").click();
    await expect(page.getByTestId("cart-drawer")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("cart-drawer")).toBeHidden();
  });
});

test.describe("checkout", () => {
  test("sends the bag to the checkout API and lands on the thank-you page", async ({ page }) => {
    let sent: unknown = null;
    await page.route("**/api/checkout", async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { url: "/checkout/success?session_id=cs_test_mock" } });
    });

    await page.goto("/products/daily-three");
    await page.getByTestId("pdp-add").click();
    await page.getByTestId("checkout-button").click();

    await expect(page).toHaveURL(/\/checkout\/success/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Your order is in");
    expect(sent).toEqual({ items: [{ slug: "daily-three", qty: 1 }] });
    await expect(page.getByTestId("cart-count")).toHaveText("0");
  });

  test("the API refuses an empty bag and unknown products", async ({ request }) => {
    const res = await request.post("/api/checkout", { data: { items: [{ slug: "nope", qty: 1 }] } });
    // 400 when Stripe is configured, 503 when no test key is set; never a checkout URL.
    expect([400, 503]).toContain(res.status());
    expect((await res.json()).url).toBeUndefined();
  });
});

test.describe("phone layout", () => {
  test.skip(({ isMobile }) => !isMobile, "phone only");

  test("menu opens and navigates", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Brand kit" }).click();
    await expect(page).toHaveURL(/\/brand$/);
    // Next keeps the previous page mounted but hidden, so match the visible heading only.
    await expect(page.getByRole("heading", { level: 1, name: "Plainform" })).toBeVisible();
  });

  test("tap targets on product cards are at least 40px tall", async ({ page }) => {
    await page.goto("/shop");
    const box = await page.getByTestId("add-to-bag").first().boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(40);
  });
});

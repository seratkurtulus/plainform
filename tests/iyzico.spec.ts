import { test, expect } from "@playwright/test";
import { iyzicoPrice, rawField, retrieveSignedValues } from "../lib/iyzico";

test.describe("iyzico helpers", () => {
  test.skip(({ isMobile }) => isMobile, "server logic, one run is enough");

  test("prices are sent the way iyzico expects", () => {
    expect(iyzicoPrice(24)).toBe("24.0");
    expect(iyzicoPrice(23.5)).toBe("23.5");
    expect(iyzicoPrice(19.99)).toBe("19.99");
    expect(iyzicoPrice(62 + 6)).toBe("68.0");
  });

  test("signature fields are read exactly as iyzico wrote them", () => {
    const text = '{"status":"success","paidPrice":24.0,"price":24.0,"currency":"USD","token":"ab-12","basketId":"PF-X"}';
    expect(rawField(text, "paidPrice")).toBe("24.0");
    expect(rawField(text, "currency")).toBe("USD");
    expect(rawField(text, "token")).toBe("ab-12");
    expect(rawField(text, "missing")).toBe("");
  });

  test("signed values follow iyzico's real result format", () => {
    // Shape taken from a real sandbox payment result (1 Dec 2026).
    const text =
      '{"status":"success","price":30.00000000,"paidPrice":30.50000000,"paymentId":"39207894","currency":"USD","basketId":"PF-MX4KABHG","paymentStatus":"SUCCESS","token":"3d3f8154-4164-47bc-a8be-56b381f4626d"}';
    expect(retrieveSignedValues(text)).toEqual([
      "SUCCESS",
      "39207894",
      "USD",
      "PF-MX4KABHG",
      "",
      "30.5",
      "30",
      "3d3f8154-4164-47bc-a8be-56b381f4626d",
    ]);
  });

  test("a callback with no valid token never reaches the thank-you page", async ({ request }) => {
    const res = await request.post("/api/checkout/iyzico", {
      form: { token: "<script>" },
      maxRedirects: 0,
    });
    expect(res.status()).toBe(303);
    expect(res.headers()["location"]).toMatch(/\/checkout\/failed$/);
  });
});

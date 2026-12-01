import { iyzicoConfigured, iyzicoPost, iyzicoSignatureOk, rawField } from "@/lib/iyzico";

// iyzico's hosted payment page posts the shopper back here with a token.
// The token alone proves nothing, so we ask iyzico for the result and check its signature
// before showing the thank-you page.
export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  const fail = (reason: string) => {
    console.error("iyzico callback:", reason);
    return Response.redirect(`${origin}/checkout/failed`, 303);
  };

  if (!iyzicoConfigured()) return fail("not configured");

  let token = "";
  try {
    const form = await request.formData();
    token = String(form.get("token") ?? "");
  } catch {
    return fail("no form body");
  }
  if (!/^[A-Za-z0-9-]{8,128}$/.test(token)) return fail("missing or malformed token");

  const text = await iyzicoPost("/payment/iyzipos/checkoutform/auth/ecom/detail", { locale: "en", token });

  const status = rawField(text, "status");
  const paymentStatus = rawField(text, "paymentStatus");
  if (status !== "success" || paymentStatus !== "SUCCESS") {
    return fail(`payment not successful (${status}/${paymentStatus}) ${rawField(text, "errorMessage")}`);
  }

  const signed = ["paymentStatus", "paymentId", "currency", "basketId", "conversationId", "paidPrice", "price", "token"].map(
    (f) => rawField(text, f),
  );
  if (!iyzicoSignatureOk(signed, rawField(text, "signature"))) return fail("signature mismatch");

  const ref = encodeURIComponent(rawField(text, "basketId"));
  return Response.redirect(`${origin}/checkout/success?ref=${ref}&provider=iyzico`, 303);
}

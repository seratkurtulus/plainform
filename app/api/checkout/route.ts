import { CATEGORY_LABELS, getProduct, type Product } from "@/lib/products";
import { FREE_SHIPPING_FROM } from "@/lib/cart-constants";
import { iyzicoConfigured, iyzicoPost, iyzicoPrice, iyzicoSignatureOk } from "@/lib/iyzico";

type Line = { slug: string; qty: number };
type Priced = { product: Product; qty: number };

const SHIPPING_FEE = 6;

function bad(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  let lines: Line[];
  try {
    const body = (await request.json()) as { items?: Line[] };
    lines = Array.isArray(body.items) ? body.items : [];
  } catch {
    return bad(400, "The bag could not be read.");
  }

  // Prices always come from the catalogue on the server, never from the browser.
  const priced: Priced[] = [];
  for (const l of lines) {
    const product = getProduct(String(l.slug));
    const qty = Math.floor(Number(l.qty));
    if (product && qty >= 1 && qty <= 9) priced.push({ product, qty });
  }
  if (priced.length === 0) return bad(400, "Your bag is empty.");

  const subtotal = priced.reduce((n, l) => n + l.product.price * l.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const origin = new URL(request.url).origin;

  if (iyzicoConfigured()) return iyzicoCheckout(request, priced, shipping, origin);
  if (process.env.STRIPE_SECRET_KEY) return stripeCheckout(priced, shipping, origin);
  return bad(503, "Checkout isn't connected yet: no payment provider keys are set.");
}

// ---------- iyzico (sandbox) ----------

async function iyzicoCheckout(request: Request, priced: Priced[], shipping: number, origin: string) {
  const items = priced.map((l) => ({
    id: l.product.code,
    name: `${l.product.code} ${l.product.name}${l.qty > 1 ? ` x${l.qty}` : ""}`,
    category1: CATEGORY_LABELS[l.product.category],
    itemType: "PHYSICAL",
    price: iyzicoPrice(l.product.price * l.qty),
  }));
  if (shipping > 0) {
    items.push({ id: "SHIP", name: "Standard shipping", category1: "Shipping", itemType: "PHYSICAL", price: iyzicoPrice(shipping) });
  }
  const total = priced.reduce((n, l) => n + l.product.price * l.qty, 0) + shipping;
  const conversationId = `pf-${Date.now().toString(36)}`;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "85.34.78.112";

  // Sandbox test buyer. A live store would collect these details in its own checkout step.
  const address = {
    contactName: "Test Buyer",
    city: "Istanbul",
    country: "Turkey",
    address: "Plainform demo address, Istanbul",
    zipCode: "34000",
  };

  const text = await iyzicoPost("/payment/iyzipos/checkoutform/initialize/auth/ecom", {
    locale: "en",
    conversationId,
    price: iyzicoPrice(total),
    paidPrice: iyzicoPrice(total),
    currency: process.env.IYZICO_CURRENCY ?? "USD",
    basketId: conversationId.toUpperCase(),
    paymentGroup: "PRODUCT",
    callbackUrl: `${origin}/api/checkout/iyzico`,
    buyer: {
      id: "PF-TEST-BUYER",
      name: "Test",
      surname: "Buyer",
      email: "test.buyer@example.com",
      identityNumber: "74300864791",
      registrationAddress: address.address,
      ip,
      city: address.city,
      country: address.country,
      zipCode: address.zipCode,
    },
    shippingAddress: address,
    billingAddress: address,
    basketItems: items,
  });

  let data: { status?: string; token?: string; paymentPageUrl?: string; signature?: string; errorMessage?: string };
  try {
    data = JSON.parse(text);
  } catch {
    return bad(502, "The payment provider sent an unreadable answer.");
  }
  if (data.status !== "success" || !data.paymentPageUrl || !data.token) {
    console.error("iyzico initialize failed:", data.errorMessage ?? text.slice(0, 300));
    return bad(502, "The payment provider didn't accept the order. Please try again.");
  }
  if (!iyzicoSignatureOk([conversationId, data.token], data.signature)) {
    console.error("iyzico initialize: signature mismatch");
    return bad(502, "The payment provider's answer could not be verified.");
  }
  return Response.json({ url: data.paymentPageUrl });
}

// ---------- Stripe (test mode) ----------

async function stripeCheckout(priced: Priced[], shipping: number, origin: string) {
  const key = process.env.STRIPE_SECRET_KEY ?? "";
  if (!key.startsWith("sk_test_") && !key.startsWith("rk_test_")) {
    return bad(500, "This demo only runs Stripe in test mode.");
  }
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/shop`);
  ["US", "GB", "CA", "IE", "DE", "FR", "NL", "TR", "AU"].forEach((c, i) =>
    form.set(`shipping_address_collection[allowed_countries][${i}]`, c),
  );
  priced.forEach((l, i) => {
    form.set(`line_items[${i}][quantity]`, String(l.qty));
    form.set(`line_items[${i}][price_data][currency]`, "usd");
    form.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(l.product.price * 100)));
    form.set(`line_items[${i}][price_data][product_data][name]`, `${l.product.code} ${l.product.name}`);
  });
  form.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  form.set("shipping_options[0][shipping_rate_data][display_name]", shipping ? "Standard shipping" : "Free shipping");
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(shipping * 100));
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "usd");

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
  });
  const data = (await res.json()) as { url?: string; error?: { message?: string } };
  if (!res.ok || !data.url) {
    console.error("Stripe checkout failed", data.error?.message);
    return bad(502, "The payment provider didn't accept the order. Please try again.");
  }
  return Response.json({ url: data.url });
}

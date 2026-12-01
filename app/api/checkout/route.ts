import { getProduct } from "@/lib/products";
import { FREE_SHIPPING_FROM } from "@/lib/cart-constants";

type Line = { slug: string; qty: number };

const SHIPPING_COUNTRIES = ["US", "GB", "CA", "IE", "DE", "FR", "NL", "TR", "AU"];

function bad(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return bad(503, "Checkout isn't connected yet: no Stripe test key is set.");
  if (!key.startsWith("sk_test_") && !key.startsWith("rk_test_")) {
    return bad(500, "This demo only runs Stripe in test mode.");
  }

  let lines: Line[];
  try {
    const body = (await request.json()) as { items?: Line[] };
    lines = Array.isArray(body.items) ? body.items : [];
  } catch {
    return bad(400, "The bag could not be read.");
  }

  const priced = lines
    .map((l) => ({ product: getProduct(String(l.slug)), qty: Math.floor(Number(l.qty)) }))
    .filter((l) => l.product && l.qty >= 1 && l.qty <= 9);
  if (priced.length === 0) return bad(400, "Your bag is empty.");

  const subtotal = priced.reduce((n, l) => n + l.product!.price * l.qty, 0);
  const origin = new URL(request.url).origin;

  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/shop`);
  form.set("billing_address_collection", "auto");
  SHIPPING_COUNTRIES.forEach((c, i) => form.set(`shipping_address_collection[allowed_countries][${i}]`, c));
  priced.forEach((l, i) => {
    const p = l.product!;
    form.set(`line_items[${i}][quantity]`, String(l.qty));
    form.set(`line_items[${i}][price_data][currency]`, "usd");
    form.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(p.price * 100)));
    form.set(`line_items[${i}][price_data][product_data][name]`, `${p.code} ${p.name}`);
    form.set(`line_items[${i}][price_data][product_data][description]`, `${p.size} · Batch ${p.batch.id}`);
  });
  const free = subtotal >= FREE_SHIPPING_FROM;
  form.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  form.set("shipping_options[0][shipping_rate_data][display_name]", free ? "Free shipping" : "Standard shipping");
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", free ? "0" : "600");
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "usd");
  form.set("metadata[source]", "plainform-demo");

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form,
  });
  const data = (await res.json()) as { url?: string; error?: { message?: string } };
  if (!res.ok || !data.url) {
    console.error("Stripe checkout failed", data.error?.message);
    return bad(502, "The payment provider didn't accept the order. Please try again.");
  }
  return Response.json({ url: data.url });
}

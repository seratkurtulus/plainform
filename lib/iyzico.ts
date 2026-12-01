import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// iyzico's API, called directly. Each request is signed the way their official
// Node client signs it (IYZWSv2): HMAC-SHA256 over random key + path + JSON body.

const SANDBOX = "https://sandbox-api.iyzipay.com";

export function iyzicoConfigured(): boolean {
  return Boolean(process.env.IYZICO_API_KEY && process.env.IYZICO_SECRET_KEY);
}

function config() {
  const apiKey = process.env.IYZICO_API_KEY;
  const secretKey = process.env.IYZICO_SECRET_KEY;
  const base = process.env.IYZICO_BASE_URL ?? SANDBOX;
  if (!apiKey || !secretKey) throw new Error("iyzico keys are not set");
  if (!base.startsWith("https://sandbox-")) throw new Error("This demo only talks to the iyzico sandbox");
  return { apiKey, secretKey, base };
}

/** POSTs a signed request and returns the raw response text (kept raw so signatures can be checked). */
export async function iyzicoPost(path: string, body: Record<string, unknown>): Promise<string> {
  const { apiKey, secretKey, base } = config();
  const randomKey = `${Date.now()}${randomBytes(6).toString("hex")}`;
  const json = JSON.stringify(body);
  const signature = createHmac("sha256", secretKey).update(randomKey + path + json).digest("hex");
  const auth = Buffer.from(`apiKey:${apiKey}&randomKey:${randomKey}&signature:${signature}`).toString("base64");

  const res = await fetch(base + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "x-iyzi-rnd": randomKey,
      Authorization: `IYZWSv2 ${auth}`,
    },
    body: json,
    cache: "no-store",
  });
  return res.text();
}

/** Checks the signature iyzico puts on its responses: HMAC-SHA256 over the listed values joined by ":". */
export function iyzicoSignatureOk(values: string[], signature: unknown): boolean {
  if (typeof signature !== "string" || signature.length === 0) return false;
  const { secretKey } = config();
  const expected = createHmac("sha256", secretKey).update(values.join(":")).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Reads a field exactly as written in the JSON text (numbers keep their formatting, e.g. "24.0"). */
export function rawField(text: string, field: string): string {
  const m = text.match(new RegExp(`"${field}"\\s*:\\s*("((?:[^"\\\\]|\\\\.)*)"|[-0-9.eE+]+|null|true|false)`));
  if (!m) return "";
  return m[2] !== undefined ? m[2] : m[1];
}

/**
 * The values iyzico signs on a checkout-form result, in order. Checked against a real sandbox
 * payment: prices are signed without trailing zeros ("30.00000000" -> "30"), and conversationId
 * is empty when the result request didn't send one.
 */
export function retrieveSignedValues(text: string): string[] {
  const num = (v: string) => (v === "" ? "" : String(parseFloat(v)));
  return [
    rawField(text, "paymentStatus"),
    rawField(text, "paymentId"),
    rawField(text, "currency"),
    rawField(text, "basketId"),
    rawField(text, "conversationId"),
    num(rawField(text, "paidPrice")),
    num(rawField(text, "price")),
    rawField(text, "token"),
  ];
}

/** iyzico wants prices as strings with at least one decimal: 24 -> "24.0", 23.5 -> "23.5". */
export function iyzicoPrice(n: number): string {
  const s = parseFloat(n.toFixed(2)).toString();
  return s.includes(".") ? s : `${s}.0`;
}

// The public address of the store. Vercel sets VERCEL_PROJECT_PRODUCTION_URL on its builds.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/method", label: "Method" },
  { href: "/brand", label: "Brand kit" },
] as const;

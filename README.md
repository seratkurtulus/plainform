# Plainform — concept store

A complete e-commerce build for a made-up skincare brand: brand kit, store, checkout, SEO and automated checks. Built with Claude Code as a portfolio piece. Nothing is for sale; checkout runs in the iyzico sandbox.

**Idea:** skincare with the numbers on the label. Every product shows its active percentage, pH, batch and tested date.

## What's in it

| Area | Where |
| --- | --- |
| Brand kit (logo, colour, type, packaging, voice) | `/brand` page, `components/Logo.tsx`, `public/brand/` |
| Packaging renders (SVG, one label system for all packs) | `components/ProductVisual.tsx` |
| Products, copy and the claims word list | `lib/products.ts` |
| Bag (saved in the browser, synced across tabs) | `lib/cart.tsx`, `components/CartDrawer.tsx` |
| Checkout: iyzico hosted form (sandbox), Stripe Checkout as a second option; prices set on the server | `app/api/checkout/route.ts`, `lib/iyzico.ts` |
| Payment confirmation: asks iyzico for the result and checks its signature before the thank-you page | `app/api/checkout/iyzico/route.ts` |
| SEO: titles, descriptions, canonical URLs, sitemap, robots, Open Graph image, Product structured data | `app/**/page.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` |
| Real 404 status for unknown products | `proxy.ts` |

## Checks

Every pull request runs `.github/workflows/checks.yml`: lint, production build, then Playwright on desktop and iPhone 14 sizes.

- **Every page:** loads, exactly one `h1`, a title and description, no console errors, no sideways scroll on a phone.
- **Bag:** add from the grid and the product page, change quantity, remove, free-shipping threshold, survives a reload, Escape closes it.
- **Checkout:** the bag reaches the checkout API intact and the thank-you page clears the bag; the API rejects unknown products.
- **Phone:** the menu works, tap targets are at least 40 px.
- **Claims rule:** product copy and rendered product pages may not use medical words (treat, heal, repair, cure, acne and others). The build fails if one appears.
- **Screenshots:** full-page phone and desktop shots of every page, uploaded with the report.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run check          # lint + build + all tests
```

Checkout needs iyzico **sandbox** keys in `.env.local` (or a Stripe test key as the alternative):

```
IYZICO_API_KEY=sandbox-...
IYZICO_SECRET_KEY=sandbox-...
```

The code only talks to the iyzico sandbox and refuses live Stripe keys. Prices are in USD, so use iyzico's non-Turkish test card: `5400 0100 0000 0004`, `12/30`, `123`. `node scripts/iyzico-pay.mjs` runs a full sandbox order in a headless browser.

## Stack

Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, TypeScript, Playwright. Deployed on Vercel with a preview URL for every pull request.

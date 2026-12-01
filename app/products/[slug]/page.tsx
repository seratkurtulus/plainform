import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProduct, products, CATEGORY_LABELS } from "@/lib/products";
import { ProductVisual } from "@/components/ProductVisual";
import { AddToBag } from "@/components/AddToBag";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} (${p.size})`,
    description: `${p.tagline} ${p.code}, ${p.size}, ${formatPrice(p.price)}. Batch ${p.batch.id}.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} · Plainform`, description: p.tagline, type: "website" },
  };
}

function Section({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-line" open={open}>
      <summary className="flex items-center justify-between py-5 text-[1.02rem]">
        {title}
        <span className="relative h-3 w-3" aria-hidden>
          <span className="absolute left-0 top-1/2 h-px w-3 bg-ink" />
          <span className="plus-v absolute left-1/2 top-0 h-3 w-px bg-ink" />
        </span>
      </summary>
      <div className="pb-6 text-[0.95rem] leading-relaxed text-graphite">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const pairs = p.pairsWith.map((s) => getProduct(s)).filter((x) => x !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.code,
    description: p.description,
    brand: { "@type": "Brand", name: "Plainform" },
    category: CATEGORY_LABELS[p.category],
    url: `${SITE_URL}/products/${p.slug}`,
    offers: {
      "@type": "Offer",
      price: p.price.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/products/${p.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-graphite">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/shop" className="hover:text-ink">Shop</Link>
            </li>
            <li aria-hidden>/</li>
            <li>{CATEGORY_LABELS[p.category]}</li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{p.code}</li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 grid-cols-1 md:grid-cols-12 md:gap-8">
          {/* Gallery */}
          <div className="md:col-span-7">
            <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:gap-3 md:overflow-visible md:px-0">
              <div className="stage relative flex aspect-[4/5] w-[86%] shrink-0 snap-center items-end justify-center overflow-hidden rounded-sm md:w-auto">
                <ProductVisual
                  product={p}
                  variant="pdp"
                  className={`mb-[4%] w-auto ${p.category === "set" ? "h-[72%]" : "h-[86%]"}`}
                />
                <span className="absolute left-5 top-5 font-mono text-[0.72rem] text-graphite">
                  {p.code} · {p.size}
                </span>
              </div>
              <div className="relative flex aspect-[4/5] w-[86%] shrink-0 snap-center items-center justify-center overflow-hidden rounded-sm bg-mist md:hidden">
                <ProductVisual product={p} variant="pdp-m" className="h-[200%] w-auto translate-y-[18%]" />
              </div>
              <div className="hidden gap-3 md:grid md:grid-cols-2">
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-sm bg-mist">
                  <ProductVisual product={p} variant="pdp-zoom" className="h-[210%] w-auto translate-y-[20%]" />
                  <span className="absolute bottom-4 left-4 font-mono text-[0.7rem] text-graphite">Label detail</span>
                </div>
                <div
                  className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-sm p-5"
                  style={{
                    background:
                      p.glass === "amber"
                        ? "radial-gradient(80% 70% at 35% 30%, #f6e7d4 0%, #e9cfae 45%, #d8b48a 100%)"
                        : "radial-gradient(80% 70% at 35% 30%, #fbfaf7 0%, #ece8e0 50%, #dcd6ca 100%)",
                  }}
                >
                  <span className="font-mono text-[0.7rem] text-graphite">Texture</span>
                  <span className="display mt-1 text-2xl">{p.texture}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Buy box */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <p className="font-mono text-[0.78rem] text-graphite">
                {p.code} · {CATEGORY_LABELS[p.category]}
              </p>
              <h1 className="display mt-2 text-5xl sm:text-6xl">{p.name}</h1>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-graphite">{p.tagline}</p>
              <p className="mt-6 font-mono text-2xl" data-testid="pdp-price">
                {formatPrice(p.price)} <span className="text-sm text-graphite">· {p.size}</span>
              </p>

              <dl className="mt-6 grid grid-cols-3 divide-x divide-line rounded-sm border border-line">
                {p.numbers.map((n) => (
                  <div key={n.label} className="px-3 py-3">
                    <dt className="truncate text-[0.72rem] text-graphite">{n.label}</dt>
                    <dd className="mt-1 font-mono text-[1.05rem]">{n.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6">
                <AddToBag slug={p.slug} />
              </div>
              <ul className="mt-4 space-y-1 text-sm text-graphite">
                <li>Ships in 1–2 working days · Free over $50</li>
                <li>
                  Batch <span className="font-mono text-ink">{p.batch.id}</span> · tested {p.batch.tested}
                </li>
              </ul>

              <div className="mt-8 border-t border-line">
                <Section title="What it does" open>
                  <p>{p.description}</p>
                </Section>
                <Section title="How to use">
                  <p>{p.howToUse}</p>
                </Section>
                <Section title="Full ingredients">
                  <p className="font-mono text-[0.8rem] leading-relaxed">{p.inci}</p>
                </Section>
                <Section title="What it won't do">
                  <p>{p.wontDo}</p>
                </Section>
                <Section title="Batch record">
                  <dl className="grid grid-cols-2 gap-y-2 font-mono text-[0.8rem]">
                    <dt>Batch</dt>
                    <dd className="text-ink">{p.batch.id}</dd>
                    <dt>Made</dt>
                    <dd className="text-ink">{p.batch.made}</dd>
                    <dt>Tested</dt>
                    <dd className="text-ink">{p.batch.tested}</dd>
                    <dt>Texture</dt>
                    <dd className="text-ink">{p.texture}</dd>
                  </dl>
                </Section>
              </div>
            </div>
          </div>
        </div>

        {pairs.length > 0 && (
          <section className="mt-28">
            <Reveal>
              <p className="eyebrow">Pairs with</p>
              <h2 className="display mt-3 text-5xl">Use it with</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3">
              {pairs.map((x) => (
                <ProductCard key={x.slug} product={x} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

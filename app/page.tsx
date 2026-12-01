import Link from "next/link";
import { getProduct, products, formatPrice, type Product } from "@/lib/products";
import { ProductVisual } from "@/components/ProductVisual";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { AddToBag } from "@/components/AddToBag";

const formulas = products.filter((p) => p.category !== "set");

function must(slug: string): Product {
  const p = getProduct(slug);
  if (!p) throw new Error(`Missing product ${slug}`);
  return p;
}

export default function Home() {
  const vitc = must("vitamin-c-10");
  const nia = must("niacinamide-5");
  const cream = must("ceramide-cream");
  const set = must("daily-three");

  const tickerItems = formulas.map(
    (p) => `${p.code} ${p.name.toUpperCase()} · BATCH ${p.batch.id} · TESTED ${p.batch.tested.toUpperCase()}`,
  );

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 sm:px-6 grid-cols-1 md:grid-cols-12 md:gap-6 md:pt-16 lg:px-10">
        <div className="flex flex-col justify-center md:col-span-6 lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Six formulas · Every batch dated</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display mt-5 text-[3.4rem] sm:text-[4.6rem] lg:text-[5.6rem]">
              Skincare with the <em className="italic">numbers</em> on the label.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-graphite">
              Every Plainform bottle prints its active percentage, its pH, its batch and the day that batch was tested.
              Nothing to decode, nothing to take on trust.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/shop"
              className="flex h-13 items-center rounded-full bg-ink px-7 text-paper transition-colors hover:bg-black"
            >
              Shop the formulas
            </Link>
            <Link href="#read-the-label" className="border-b border-ink pb-0.5 text-[0.95rem]">
              How to read a label
            </Link>
          </Reveal>
        </div>

        <Reveal delay={120} className="md:col-span-6 lg:col-span-7">
          <div className="stage relative aspect-square overflow-hidden rounded-sm sm:aspect-[6/5]">
            {/* plinth */}
            <div className="absolute inset-x-[8%] bottom-0 h-[16%]" aria-hidden>
              <div className="h-[14%] bg-[#efebe4]" />
              <div className="h-[86%] bg-gradient-to-b from-[#d9d2c5] to-[#cfc7b8]" />
            </div>
            <div className="absolute inset-x-0 bottom-[14.4%] flex h-[78%] items-end justify-center">
              <ProductVisual product={vitc} variant="hero" className="-mr-[7%] h-[74%] w-auto" />
              <ProductVisual product={nia} variant="hero" className="relative z-10 h-full w-auto" />
              <ProductVisual product={cream} variant="hero" className="-ml-[5%] h-[72%] w-auto" />
            </div>
            <span className="absolute left-[6%] top-[7%] rounded-full bg-paper/80 px-3 py-1.5 font-mono text-[0.7rem] backdrop-blur-sm">
              Niacinamide 5.0%
            </span>
            <span className="absolute right-[6%] top-[7%] rounded-full bg-paper/80 px-3 py-1.5 font-mono text-[0.7rem] backdrop-blur-sm">
              pH 6.0
            </span>
            <span className="absolute bottom-[4.5%] left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[0.7rem] text-paper sm:block">
              Batch {nia.batch.id} · tested {nia.batch.tested}
            </span>
          </div>
        </Reveal>
      </section>

      {/* Ticker */}
      <div className="ticker overflow-hidden border-y border-line bg-paper py-3" aria-hidden>
        <div className="ticker-track flex w-max gap-10 whitespace-nowrap font-mono text-[0.72rem] tracking-[0.06em] text-graphite">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
          ))}
        </div>
      </div>

      {/* Formulas */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow">The range</p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">Six formulas. One job each.</h2>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/shop" className="border-b border-ink pb-0.5 text-[0.95rem]">
              Shop all, with filters
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3">
          {formulas.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 90}>
              <ProductCard product={p} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Read the label */}
      <section id="read-the-label" className="mx-auto mt-32 max-w-7xl scroll-mt-28 px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 grid-cols-1 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-6">
            <div className="stage relative flex aspect-square items-end justify-center overflow-hidden rounded-sm">
              <ProductVisual product={nia} variant="label" className="mb-[3%] h-[94%] w-auto" />
            </div>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8 md:self-center">
            <Reveal>
              <p className="eyebrow">Read the label</p>
              <h2 className="display mt-3 text-5xl sm:text-6xl">Five things every bottle tells you.</h2>
            </Reveal>
            <ol className="mt-10 divide-y divide-line border-y border-line">
              {[
                ["Formula number", "F02. One number per formula, so you can tell them apart at a glance."],
                ["Active and strength", "Niacinamide 5%. The percentage is the real amount in the bottle."],
                ["pH", "6.0. Measured on every batch, printed on the box and on this site."],
                ["Batch", "2611-B. Made in November 2026. Every batch gets its own code."],
                ["Tested date", "The day the finished batch passed its checks. We don't ship before it."],
              ].map(([title, body], i) => (
                <Reveal as="li" key={title} delay={i * 70} className="grid grid-cols-[3rem_1fr] gap-2 py-5">
                  <span className="font-mono text-sm text-signal">0{i + 1}</span>
                  <span>
                    <span className="block text-[1.02rem]">{title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-graphite">{body}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Set */}
      <section className="mt-32 bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 grid-cols-1 md:grid-cols-12 lg:px-10">
          <Reveal className="md:col-span-5">
            <p className="eyebrow !text-paper/60">{set.code} · Routine set</p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">{set.name}</h2>
            <p className="mt-5 max-w-md leading-relaxed text-paper/75">{set.description}</p>
            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-mono text-2xl">{formatPrice(set.price)}</span>
              <span className="font-mono text-sm text-paper/50 line-through">{formatPrice(set.price + 8)}</span>
            </div>
            <div className="mt-6 max-w-sm [&_button]:border-paper [&_button]:hover:bg-paper [&_button]:hover:text-ink">
              <AddToBag slug={set.slug} compact />
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-7">
            <div className="relative flex aspect-[4/3] items-end justify-center overflow-hidden rounded-sm bg-[#22211f]">
              <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(70% 60% at 50% 35%, #3a3834 0%, rgba(34,33,31,0) 70%)" }}
                aria-hidden
              />
              <ProductVisual product={set} variant="band" className="relative mb-[5%] h-[80%] w-auto" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Batch log */}
      <section className="mx-auto mt-32 max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 grid-cols-1 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Batch log</p>
            <h2 className="display mt-3 text-5xl">What&apos;s on the shelf now.</h2>
            <p className="mt-5 leading-relaxed text-graphite">
              Every order ships from the batches below. When a new batch is tested, this table changes.
            </p>
          </Reveal>
          <Reveal delay={100} className="min-w-0 md:col-span-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left font-mono text-[0.8rem]">
                <caption className="sr-only">Current batches</caption>
                <thead>
                  <tr className="border-b border-ink text-graphite">
                    <th scope="col" className="py-3 pr-4 font-normal">Formula</th>
                    <th scope="col" className="py-3 pr-4 font-normal">Batch</th>
                    <th scope="col" className="py-3 pr-4 font-normal">Made</th>
                    <th scope="col" className="py-3 pr-4 font-normal">Tested</th>
                    <th scope="col" className="py-3 font-normal">pH</th>
                  </tr>
                </thead>
                <tbody>
                  {formulas.map((p) => (
                    <tr key={p.slug} className="border-b border-line">
                      <td className="py-3 pr-4">
                        <Link href={`/products/${p.slug}`} className="hover:underline">
                          <span className="text-graphite">{p.code}</span> {p.name}
                        </Link>
                      </td>
                      <td className="py-3 pr-4">{p.batch.id}</td>
                      <td className="py-3 pr-4">{p.batch.made}</td>
                      <td className="py-3 pr-4">{p.batch.tested}</td>
                      <td className="py-3">{p.numbers.find((n) => n.label === "pH")?.value ?? "n/a"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="mx-auto mt-32 max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {[
            ["Declared, not implied", "If an ingredient matters enough to mention, its percentage is on the label."],
            ["One job per formula", "Each bottle does one thing well. Combine them; don't buy what you don't need."],
            ["Cosmetic claims only", "We describe how skin looks and feels, and stop there. No promises about conditions."],
          ].map(([t, b], i) => (
            <Reveal key={t} delay={i * 90} className="bg-paper p-8">
              <span className="font-mono text-sm text-signal">0{i + 1}</span>
              <h3 className="display mt-6 text-3xl">{t}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{b}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

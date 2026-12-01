import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { BANNED_CLAIM_WORDS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Method",
  description: "How a Plainform formula is made, tested, dated and described, and the claims we will never make.",
  alternates: { canonical: "/method" },
};

const STEPS = [
  ["Brief", "One formula, one job. We write down what it should do for how skin looks or feels, and nothing else."],
  ["Bench", "Small lab batches at different strengths. We pick the lowest strength that does the job."],
  ["Stability", "Twelve weeks at 40 °C, in light and dark, to check colour, smell, pH and texture hold."],
  ["Batch", "Full-size batches get a code: year, month and a letter. 2611-B is November 2026, second batch."],
  ["Test", "Each finished batch is checked for pH, appearance and microbiology before anything ships."],
  ["Label", "The active strength, pH, batch and tested date go on the label, the box and this website."],
];

const SAY = [
  "Skin looks more even",
  "Feels smoother and softer",
  "Pores look smaller",
  "Helps skin feel comfortable",
];

export default function MethodPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-10">
      <Reveal>
        <p className="eyebrow">Method</p>
        <h1 className="display mt-3 max-w-4xl text-6xl sm:text-7xl">From brief to label in six steps.</h1>
      </Reveal>

      <ol className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map(([t, b], i) => (
          <Reveal as="li" key={t} delay={(i % 3) * 80} className="bg-paper p-8">
            <span className="font-mono text-sm text-signal">0{i + 1}</span>
            <h2 className="display mt-8 text-4xl">{t}</h2>
            <p className="mt-3 leading-relaxed text-graphite">{b}</p>
          </Reveal>
        ))}
      </ol>

      <section className="mt-32 grid gap-12 grid-cols-1 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-5">
          <p className="eyebrow">Claims</p>
          <h2 className="display mt-3 text-5xl sm:text-6xl">What we say, and what we never say.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-graphite">
            Plainform makes cosmetics. A cosmetic can describe how skin looks and feels. The moment copy says a product
            treats or fixes a condition, it becomes a medicine claim. Our build checks every product page against the
            list on the right and fails if one of those words appears.
          </p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 md:col-span-6 md:col-start-7">
          <Reveal className="rounded-sm border border-line p-6">
            <p className="eyebrow">We say</p>
            <ul className="mt-4 space-y-3">
              {SAY.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={90} className="rounded-sm bg-ink p-6 text-paper">
            <p className="eyebrow !text-paper/60">We never say</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {BANNED_CLAIM_WORDS.map((w) => (
                <li key={w} className="rounded-full border border-paper/25 px-3 py-1 font-mono text-[0.75rem] line-through decoration-signal">
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Reveal className="mt-28 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
        <p className="display text-4xl">See the numbers for yourself.</p>
        <Link href="/shop" className="flex h-13 items-center rounded-full bg-ink px-7 text-paper hover:bg-black">
          Shop the formulas
        </Link>
      </Reveal>
    </div>
  );
}

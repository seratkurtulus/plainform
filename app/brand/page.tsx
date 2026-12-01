import type { Metadata } from "next";
import { Logo, Mark } from "@/components/Logo";
import { ProductVisual } from "@/components/ProductVisual";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Brand kit",
  description: "The Plainform brand kit: logo, colour, type, label system, packaging and voice.",
  alternates: { canonical: "/brand" },
};

const COLOURS = [
  { name: "Paper", hex: "#F3F0EA", rgb: "243 240 234", use: "Page background, labels", dark: false },
  { name: "Ink", hex: "#151515", rgb: "21 21 21", use: "Type, caps, primary buttons", dark: true },
  { name: "Stone", hex: "#E7E2D8", rgb: "231 226 216", use: "Product stages, cards", dark: false },
  { name: "Graphite", hex: "#5C5850", rgb: "92 88 80", use: "Secondary text, data", dark: true },
  { name: "Mist", hex: "#DFE4E1", rgb: "223 228 225", use: "Detail shots, cool contrast", dark: false },
  { name: "Signal", hex: "#D9542C", rgb: "217 84 44", use: "The batch dot. Small doses only", dark: true },
];

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-8">
      <Reveal className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-signal">{n}</span>
        <h2 className="display text-4xl sm:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function BrandPage() {
  const formulas = products.filter((p) => p.category !== "set");

  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-10">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Brand kit · v1.0 · December 2026</p>
          <h1 className="display mt-3 text-6xl sm:text-8xl">Plainform</h1>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-graphite">
            One idea runs through everything: the numbers on the label. The identity is quiet so the numbers can be
            loud.
          </p>
        </div>
        <a
          href="/brand/plainform-logo.svg"
          download
          className="flex h-12 items-center self-start rounded-full border border-ink px-6 text-sm hover:bg-ink hover:text-paper md:self-auto"
        >
          Download logo (SVG)
        </a>
      </Reveal>

      <div className="mt-20 space-y-28">
        <Block n="01" title="Logo">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="flex aspect-[4/3] items-center justify-center rounded-sm border border-line bg-paper md:col-span-2">
              <Logo className="scale-[2.4]" />
            </div>
            <div className="grid gap-3">
              <div className="flex items-center justify-center rounded-sm bg-ink py-12 text-paper">
                <Logo className="scale-150" />
              </div>
              <div className="flex items-center justify-center rounded-sm bg-stone py-12">
                <Mark size={56} />
              </div>
            </div>
          </div>
          <div className="mt-8 grid gap-8 text-[0.95rem] leading-relaxed text-graphite md:grid-cols-3">
            <p>
              <span className="text-ink">The level mark.</span> A ring with its lower segment filled: a measured line,
              like liquid in a flask. It is the only graphic device in the identity.
            </p>
            <p>
              <span className="text-ink">Wordmark.</span> Geist Medium, all lower case, tracked −3.5%. Always set from
              the master file; never retyped.
            </p>
            <p>
              <span className="text-ink">Space and size.</span> Keep clear space equal to the mark&apos;s height on all
              sides. Smallest use: 16 px for the mark, 72 px wide for the lock-up.
            </p>
          </div>
        </Block>

        <Block n="02" title="Colour">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {COLOURS.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 60}>
                <div
                  className={`flex aspect-[3/4] flex-col justify-end rounded-sm p-4 ${c.dark ? "text-paper" : "text-ink"} ${c.name === "Paper" ? "border border-line" : ""}`}
                  style={{ background: c.hex }}
                >
                  <p className="display text-2xl">{c.name}</p>
                  <p className="mt-1 font-mono text-[0.72rem] opacity-80">{c.hex}</p>
                  <p className="font-mono text-[0.72rem] opacity-60">RGB {c.rgb}</p>
                </div>
                <p className="mt-2 text-sm text-graphite">{c.use}</p>
              </Reveal>
            ))}
          </ul>
        </Block>

        <Block n="03" title="Type">
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="rounded-sm border border-line p-6">
              <p className="eyebrow">Display · Instrument Serif</p>
              <p className="display mt-6 text-7xl">Aa</p>
              <p className="display mt-4 text-3xl">Skincare with the numbers on the label.</p>
              <p className="mt-4 text-sm text-graphite">Headlines and product names. Tight leading, never bold.</p>
            </div>
            <div className="rounded-sm border border-line p-6">
              <p className="eyebrow">Text · Geist</p>
              <p className="mt-6 text-7xl tracking-tight">Aa</p>
              <p className="mt-4 text-lg leading-relaxed">
                Three drops on clean skin, morning and evening, before moisturiser.
              </p>
              <p className="mt-4 text-sm text-graphite">Body copy, buttons and navigation.</p>
            </div>
            <div className="rounded-sm border border-line p-6">
              <p className="eyebrow">Numbers · Geist Mono</p>
              <p className="mt-6 font-mono text-7xl tracking-tight">5.0%</p>
              <p className="mt-4 font-mono text-lg">pH 6.0 · BATCH 2611-B</p>
              <p className="mt-4 text-sm text-graphite">Every figure, code, price and date. Numbers are never in serif.</p>
            </div>
          </div>
        </Block>

        <Block n="04" title="Packaging">
          <div className="stage flex items-end justify-center gap-[2%] overflow-x-auto rounded-sm px-6 pb-8 pt-16">
            {formulas.map((p) => (
              <ProductVisual key={p.slug} product={p} variant="brand" className="h-56 w-auto shrink-0 sm:h-72 lg:h-80" />
            ))}
          </div>
          <div className="mt-8 grid gap-8 text-[0.95rem] leading-relaxed text-graphite md:grid-cols-3">
            <p>
              <span className="text-ink">Frosted glass</span> for serums and oils; amber for anything light-sensitive
              (F04); matte white for cleanser and cream.
            </p>
            <p>
              <span className="text-ink">Black caps and droppers</span> across the range, so the line reads as one
              family on a shelf.
            </p>
            <p>
              <span className="text-ink">One label system.</span> Formula number in serif, strength in mono, batch and
              tested date at the foot. The orange batch dot is the only colour.
            </p>
          </div>
        </Block>

        <Block n="05" title="Voice">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-sm border border-line p-6">
              <p className="eyebrow">Write like this</p>
              <p className="display mt-4 text-3xl">“5% is enough. We tested 10% and saw more stinging, not better results.”</p>
              <ul className="mt-6 space-y-2 text-[0.95rem] text-graphite">
                <li>Short sentences. Real numbers.</li>
                <li>Say what a formula won&apos;t do, too.</li>
                <li>Describe how skin looks and feels.</li>
              </ul>
            </div>
            <div className="rounded-sm bg-ink p-6 text-paper">
              <p className="eyebrow !text-paper/60">Not like this</p>
              <p className="display mt-4 text-3xl text-paper/50 line-through decoration-signal">
                “Our revolutionary serum heals and repairs damaged skin.”
              </p>
              <ul className="mt-6 space-y-2 text-[0.95rem] text-paper/75">
                <li>No superlatives with nothing behind them.</li>
                <li>No medical words: treat, heal, repair, cure.</li>
                <li>No promises about conditions.</li>
              </ul>
            </div>
          </div>
        </Block>

        <Block n="06" title="How this kit was made">
          <ul className="grid gap-3 text-[0.95rem] leading-relaxed md:grid-cols-3">
            <li className="rounded-sm border border-line p-6">
              <p className="text-ink">Identity and packaging in code</p>
              <p className="mt-2 text-graphite">
                The mark, the labels and every bottle on this site are SVG, drawn and iterated with Claude Code, so a
                label change updates every pack at once.
              </p>
            </li>
            <li className="rounded-sm border border-line p-6">
              <p className="text-ink">Type and colour</p>
              <p className="mt-2 text-graphite">
                Open-licence Google fonts, colours checked for contrast against Paper and Ink.
              </p>
            </li>
            <li className="rounded-sm border border-line p-6">
              <p className="text-ink">Store</p>
              <p className="mt-2 text-graphite">
                Next.js, deployed on Vercel with a preview per pull request, iyzico checkout in its sandbox, automated
                checks on every change.
              </p>
            </li>
          </ul>
        </Block>
      </div>
    </div>
  );
}

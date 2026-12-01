import Link from "next/link";
import { Mark } from "./Logo";
import { products } from "@/lib/products";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 grid-cols-1 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <Mark size={36} className="text-paper" />
          <p className="display mt-6 max-w-sm text-4xl">If it isn&apos;t on the label, it isn&apos;t in the bottle.</p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow !text-paper/60">Formulas</p>
          <ul className="mt-4 space-y-2 text-[0.92rem] text-paper/85">
            {products
              .filter((p) => p.category !== "set")
              .map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="hover:text-white">
                    <span className="font-mono text-paper/50">{p.code}</span> {p.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow !text-paper/60">Plainform</p>
          <ul className="mt-4 space-y-2 text-[0.92rem] text-paper/85">
            <li>
              <Link href="/method" className="hover:text-white">Method</Link>
            </li>
            <li>
              <Link href="/brand" className="hover:text-white">Brand kit</Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-white">Shop all</Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow !text-paper/60">About this site</p>
          <p className="mt-4 text-[0.85rem] leading-relaxed text-paper/70">
            Plainform is a concept brand made for a design and build portfolio. Nothing here is for sale, and checkout
            only accepts test cards.
          </p>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-paper/50 sm:flex-row sm:justify-between sm:px-6 lg:px-10">
          <span>© 2026 Plainform (concept)</span>
          <span>Cosmetic products. Statements describe how skin looks and feels.</span>
        </div>
      </div>
    </footer>
  );
}

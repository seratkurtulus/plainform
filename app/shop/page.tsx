import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Shop all formulas",
  description:
    "Cleanser, serums, moisturisers and a routine set. Every Plainform formula lists its active percentage, pH and batch.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-10">
      <Reveal>
        <p className="eyebrow">Shop</p>
        <h1 className="display mt-3 text-6xl sm:text-7xl">All formulas</h1>
        <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-graphite">
          Start with a cleanser, one serum and a moisturiser. Add more only when you know what you want them to do.
        </p>
      </Reveal>
      <ShopGrid />
    </div>
  );
}

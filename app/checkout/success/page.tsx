import type { Metadata } from "next";
import Link from "next/link";
import { ClearCart } from "@/components/ClearCart";
import { Mark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Order placed",
  robots: { index: false },
};

export default function SuccessPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 pt-24 text-center sm:px-6">
      <ClearCart />
      <Mark size={48} />
      <p className="eyebrow mt-8">Test order · No money moved</p>
      <h1 className="display mt-3 text-6xl sm:text-7xl">Thank you. Your order is in.</h1>
      <p className="mt-6 max-w-md leading-relaxed text-graphite">
        This was a test payment in the iyzico sandbox, so nothing will ship. In a live store you would get a confirmation email now,
        with the batch codes of what you ordered.
      </p>
      <Link href="/shop" className="mt-10 flex h-13 items-center rounded-full bg-ink px-7 text-paper hover:bg-black">
        Back to the shop
      </Link>
    </div>
  );
}

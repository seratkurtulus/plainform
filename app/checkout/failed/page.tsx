import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payment not completed",
  robots: { index: false },
};

export default function FailedPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 pt-24 text-center sm:px-6">
      <p className="eyebrow">Checkout · Nothing was charged</p>
      <h1 className="display mt-3 text-6xl sm:text-7xl">The payment didn&apos;t go through.</h1>
      <p className="mt-6 max-w-md leading-relaxed text-graphite">
        Your bag is still saved. You can try again, or use the sandbox test card shown in the bag.
      </p>
      <Link href="/shop" className="mt-10 flex h-13 items-center rounded-full bg-ink px-7 text-paper hover:bg-black">
        Back to the shop
      </Link>
    </div>
  );
}

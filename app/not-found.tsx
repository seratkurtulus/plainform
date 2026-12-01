import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 pt-24 text-center">
      <p className="eyebrow">404 · Not on the label</p>
      <h1 className="display mt-3 text-6xl">This page isn&apos;t in the bottle.</h1>
      <Link href="/shop" className="mt-10 flex h-13 items-center rounded-full bg-ink px-7 text-paper hover:bg-black">
        See all formulas
      </Link>
    </div>
  );
}

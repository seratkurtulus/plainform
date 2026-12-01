import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { ProductVisual } from "./ProductVisual";
import { AddToBag } from "./AddToBag";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col" data-testid="product-card">
      <Link
        href={`/products/${product.slug}`}
        className="stage relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-sm"
        aria-label={`${product.name}, ${formatPrice(product.price)}`}
        prefetch={priority ? true : undefined}
      >
        <span className="absolute left-3 top-3 font-mono text-[0.66rem] tracking-[0.06em] text-graphite sm:left-4 sm:top-4 sm:text-[0.7rem]">
          {product.code}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-paper/70 px-2 py-0.5 font-mono text-[0.64rem] text-ink backdrop-blur-sm sm:right-4 sm:top-4 sm:px-2.5 sm:py-1 sm:text-[0.68rem]">
          {product.strength}
        </span>
        <ProductVisual
          product={product}
          variant="card"
          className={`lift mb-[4%] w-auto ${product.category === "set" ? "h-[74%]" : "h-[82%]"}`}
        />
      </Link>
      <div className="mt-3 flex flex-1 flex-col gap-1 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h3 className="text-[0.92rem] leading-snug sm:text-[1.02rem]">
            <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 hidden text-sm leading-snug text-graphite sm:block">{product.tagline}</p>
        </div>
        <p className="shrink-0 font-mono text-sm">{formatPrice(product.price)}</p>
      </div>
      <div className="relative z-10 mt-3 sm:mt-4">
        <AddToBag slug={product.slug} compact />
      </div>
    </article>
  );
}

"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, getProduct } from "@/lib/products";

export function AddToBag({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const product = getProduct(slug);
  if (!product) return null;

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => add(slug, 1)}
        className="h-10 w-full rounded-full border border-ink text-[0.85rem] sm:h-11 sm:text-[0.9rem] transition-colors hover:bg-ink hover:text-paper"
        data-testid="add-to-bag"
      >
        Add to bag
      </button>
    );
  }

  return (
    <div className="flex gap-3">
      <div className="flex h-13 items-center rounded-full border border-line">
        <button
          type="button"
          className="h-full w-11 text-graphite hover:text-ink"
          aria-label="Decrease quantity"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
        >
          −
        </button>
        <span className="w-6 text-center font-mono" aria-live="polite" aria-label={`Quantity ${qty}`}>
          {qty}
        </span>
        <button
          type="button"
          className="h-full w-11 text-graphite hover:text-ink"
          aria-label="Increase quantity"
          onClick={() => setQty((q) => Math.min(9, q + 1))}
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          add(slug, qty);
          setQty(1);
        }}
        className="flex h-13 flex-1 items-center justify-between rounded-full bg-ink px-6 text-paper transition-colors hover:bg-black"
        data-testid="pdp-add"
      >
        <span>Add to bag</span>
        <span className="font-mono text-sm text-paper/80">{formatPrice(product.price * qty)}</span>
      </button>
    </div>
  );
}

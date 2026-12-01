"use client";

import { useMemo, useState } from "react";
import { CATEGORY_LABELS, products, type Category } from "@/lib/products";
import { ProductCard } from "./ProductCard";

type Filter = "all" | Category;
type Sort = "range" | "price-asc" | "price-desc";

const FILTERS: Filter[] = ["all", "cleanse", "serum", "moisturise", "set"];

export function ShopGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("range");

  const list = useMemo(() => {
    const base = filter === "all" ? products : products.filter((p) => p.category === filter);
    if (sort === "price-asc") return [...base].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [filter, sort]);

  return (
    <>
      <div className="z-20 -mx-4 mt-8 sm:sticky sm:top-[calc(6rem+1px)] sm:mt-10 flex flex-col gap-3 border-y border-line bg-paper/90 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:-mx-10 lg:px-10">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5" role="group" aria-label="Filter by type">
          {FILTERS.map((f) => {
            const n = f === "all" ? products.length : products.filter((p) => p.category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
              >
                {f === "all" ? "All" : CATEGORY_LABELS[f]}
                <span className={`font-mono text-[0.68rem] ${active ? "text-paper/60" : "text-graphite"}`}>{n}</span>
              </button>
            );
          })}
        </div>
        <label className="flex items-center gap-2 text-sm text-graphite">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-9 rounded-full border border-line bg-paper px-3 text-ink"
          >
            <option value="range">By formula number</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {list.length} products shown
      </p>
      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 3} />
        ))}
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FREE_SHIPPING_FROM, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { ProductVisual } from "./ProductVisual";

export function CartDrawer() {
  const { items, subtotal, open, setOpen, setQty, remove } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  async function checkout() {
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((i) => ({ slug: i.slug, qty: i.qty })) }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout is not available right now.");
      window.location.assign(data.url);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Checkout is not available right now.");
    }
  }

  return (
    <div aria-hidden={!open} className={open ? "" : "pointer-events-none"}>
      <div
        className={`scrim fixed inset-0 z-40 bg-ink/30 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        tabIndex={-1}
        data-testid="cart-drawer"
        className={`drawer fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-paper outline-none ${open ? "translate-x-0 shadow-2xl" : "translate-x-full"}`}
        style={{
          visibility: open ? "visible" : "hidden",
          transition: open
            ? "transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1)"
            : "transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1), visibility 0s linear 450ms",
        }}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <p className="display text-3xl">Your bag</p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-10 rounded-full border border-line px-4 text-sm hover:border-ink"
            tabIndex={open ? 0 : -1}
          >
            Close
          </button>
        </div>

        <div className="border-b border-line px-6 py-4">
          <p className="text-sm text-graphite">
            {remaining > 0 ? (
              <>
                <span className="text-ink">{formatPrice(remaining)}</span> away from free shipping
              </>
            ) : (
              <span className="text-ink">Free shipping unlocked</span>
            )}
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-stone">
            <div className="h-full bg-ink transition-[width] duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="display text-3xl">Nothing in here yet.</p>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="mt-6 inline-block border-b border-ink pb-0.5 text-sm"
                tabIndex={open ? 0 : -1}
              >
                Browse the six formulas
              </Link>
            </div>
          ) : (
            <ul>
              {items.map((i) => (
                <li key={i.slug} className="flex gap-4 border-b border-line py-5" data-testid="cart-line">
                  <div className="stage flex h-28 w-20 shrink-0 items-end justify-center overflow-hidden rounded-sm">
                    <ProductVisual product={i.product} variant="cart" className="h-24 w-auto" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[0.7rem] text-graphite">{i.product.code}</p>
                        <p className="text-[0.95rem] leading-snug">{i.product.name}</p>
                        <p className="text-sm text-graphite">{i.product.size}</p>
                      </div>
                      <p className="font-mono text-sm">{formatPrice(i.product.price * i.qty)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-line">
                        <button
                          type="button"
                          className="h-8 w-8 text-graphite hover:text-ink"
                          aria-label={`One less ${i.product.name}`}
                          onClick={() => setQty(i.slug, i.qty - 1)}
                          tabIndex={open ? 0 : -1}
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-mono text-sm" aria-live="polite">
                          {i.qty}
                        </span>
                        <button
                          type="button"
                          className="h-8 w-8 text-graphite hover:text-ink"
                          aria-label={`One more ${i.product.name}`}
                          onClick={() => setQty(i.slug, i.qty + 1)}
                          tabIndex={open ? 0 : -1}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-sm text-graphite underline-offset-4 hover:text-ink hover:underline"
                        onClick={() => remove(i.slug)}
                        tabIndex={open ? 0 : -1}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-graphite">Subtotal</span>
              <span className="font-mono text-lg" data-testid="cart-subtotal">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-graphite">Shipping and tax are calculated at checkout.</p>
            <button
              type="button"
              onClick={checkout}
              disabled={status === "loading"}
              className="mt-4 flex h-13 w-full items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-black disabled:opacity-60"
              data-testid="checkout-button"
              tabIndex={open ? 0 : -1}
            >
              {status === "loading" ? "Opening secure checkout…" : "Check out"}
            </button>
            {status === "error" && (
              <p role="alert" className="mt-3 text-sm text-signal">
                {message}
              </p>
            )}
            <p className="mt-3 text-center font-mono text-[0.68rem] uppercase tracking-[0.06em] text-graphite">
              Test mode · Card 4242 4242 4242 4242 · Any future date
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

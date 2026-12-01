"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/lib/cart";
import { NAV } from "@/lib/site";

export function Header() {
  const { count, setOpen, ready } = useCart();
  const [menu, setMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="truncate bg-ink px-4 py-2 text-center font-mono text-[0.66rem] uppercase tracking-[0.08em] text-paper/85">
        <span className="hidden sm:inline">Concept store for a portfolio · Not for sale · Checkout runs in test mode</span>
        <span className="sm:hidden">Concept store · Not for sale · Test checkout</span>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3 md:w-1/3">
          <button
            type="button"
            className="-ml-2 flex h-10 w-10 items-center justify-center md:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((m) => !m)}
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span
                className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-300 ${menu ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-300 ${menu ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
          <nav aria-label="Main" className="hidden gap-7 text-[0.92rem] md:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-graphite transition-colors hover:text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" aria-label="Plainform home" className="md:w-1/3 md:text-center">
          <Logo />
        </Link>

        <div className="flex items-center justify-end md:w-1/3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[0.9rem] transition-colors hover:border-ink"
            aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
            data-testid="cart-button"
          >
            <span>Bag</span>
            <span
              className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[0.7rem] transition-colors ${count > 0 ? "bg-signal text-white" : "bg-stone text-graphite"}`}
              data-testid="cart-count"
            >
              {ready ? count : 0}
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`grid overflow-hidden border-line transition-[grid-template-rows] duration-300 md:hidden ${menu ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"}`}
      >
        <nav aria-label="Mobile" className="min-h-0">
          <ul className="px-4 py-2">
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-line last:border-0">
                <Link
                  href={n.href}
                  onClick={() => setMenu(false)}
                  className="display flex items-center justify-between py-4 text-3xl"
                  tabIndex={menu ? 0 : -1}
                >
                  {n.label}
                  <span aria-hidden className="font-sans text-base text-graphite">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

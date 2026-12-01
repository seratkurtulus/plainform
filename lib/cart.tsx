"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "./products";

export type CartLine = { slug: string; qty: number };
export type CartItem = CartLine & { product: Product };

type CartState = {
  items: CartItem[];
  count: number;
  subtotal: number;
  open: boolean;
  ready: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "plainform-cart-v1";
export { FREE_SHIPPING_FROM } from "./cart-constants";

function readStorage(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as CartLine[];
    return parsed.filter((l) => getProduct(l.slug) && l.qty > 0);
  } catch {
    return EMPTY;
  }
}

// The bag lives in localStorage; this small store lets React read it without
// copying it into state inside an effect, and keeps open tabs in sync.
const EMPTY: CartLine[] = [];
let snapshot: CartLine[] | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): CartLine[] {
  if (snapshot === null) snapshot = readStorage();
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    snapshot = readStorage();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function setLines(update: (prev: CartLine[]) => CartLine[]) {
  snapshot = update(getSnapshot());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    /* storage blocked: the bag still works for this visit */
  }
  listeners.forEach((l) => l());
}

const noop = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const [open, setOpen] = useState(false);

  const add = useCallback((slug: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.slug === slug);
      if (found) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: Math.min(l.qty + qty, 9) } : l,
        );
      }
      return [...prev, { slug, qty }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.slug !== slug)
        : prev.map((l) => (l.slug === slug ? { ...l, qty: Math.min(qty, 9) } : l)),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines(() => EMPTY), []);

  const value = useMemo<CartState>(() => {
    const items = lines
      .map((l) => {
        const product = getProduct(l.slug);
        return product ? { ...l, product } : null;
      })
      .filter((x): x is CartItem => x !== null);
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.product.price, 0),
      open,
      ready,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    };
  }, [lines, open, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

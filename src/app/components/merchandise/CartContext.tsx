"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  merchandiseItems,
  type MerchandiseItem,
} from "@/app/content/merchandise-data";

export const CART_STORAGE_KEY = "51r-cart-v1";
export const MAX_CART_QTY = 20;
export const MIN_CART_QTY = 1;

export interface CartEntry {
  id: number;
  qty: number;
}

export interface CartDetailedEntry extends CartEntry {
  product: MerchandiseItem;
  lineTotal: number;
}

interface CartContextValue {
  items: CartEntry[];
  detailedItems: CartDetailedEntry[];
  hasHydrated: boolean;
  totalItems: number;
  totalPrice: number;
  hasStartingPrice: boolean;
  getQty: (id: number) => number;
  add: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const PRODUCT_MAP = new Map<number, MerchandiseItem>(
  merchandiseItems.map((item) => [item.id, item])
);

const inrFormatter = new Intl.NumberFormat("en-IN");

/**
 * Formats an integer amount in Indian Rupee grouping (e.g. ₹1,347).
 */
export function formatInr(amount: number, isStartingPrice = false): string {
  const formatted = `₹${inrFormatter.format(amount)}`;
  return isStartingPrice ? `from ${formatted}` : formatted;
}

function clampQty(qty: number): number {
  if (!Number.isFinite(qty)) return MIN_CART_QTY;
  return Math.min(MAX_CART_QTY, Math.max(MIN_CART_QTY, Math.floor(qty)));
}

function parseSavedCart(raw: string | null): CartEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const deduped = new Map<number, number>();
    for (const entry of parsed) {
      if (
        !entry ||
        typeof entry !== "object" ||
        typeof (entry as CartEntry).id !== "number" ||
        typeof (entry as CartEntry).qty !== "number"
      ) {
        continue;
      }
      const { id, qty } = entry as CartEntry;
      if (!PRODUCT_MAP.has(id) || !Number.isFinite(qty) || qty <= 0) {
        continue;
      }
      const existing = deduped.get(id) ?? 0;
      deduped.set(id, clampQty(existing + Math.floor(qty)));
    }

    return Array.from(deduped.entries()).map(([id, qty]) => ({ id, qty }));
  } catch {
    return [];
  }
}

function readCartFromStorage(): CartEntry[] {
  try {
    if (typeof window === "undefined") return [];
    return parseSavedCart(window.localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return [];
  }
}

function writeCartToStorage(items: CartEntry[]): void {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage failures (e.g. private browsing / quota exceeded)
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);
  const skipNextWriteRef = useRef(true);

  // Load persisted cart after mount to prevent hydration mismatches
  useEffect(() => {
    const restored = readCartFromStorage();
    skipNextWriteRef.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(restored);
    setHasHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== CART_STORAGE_KEY) return;
      skipNextWriteRef.current = true;
      setItems(parseSavedCart(event.newValue));
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Persist cart whenever items change after initial load
  useEffect(() => {
    if (!hasHydrated) return;
    if (skipNextWriteRef.current) {
      skipNextWriteRef.current = false;
      return;
    }
    writeCartToStorage(items);
  }, [items, hasHydrated]);

  const add = useCallback((id: number, qty = 1) => {
    if (!PRODUCT_MAP.has(id)) return;
    setItems((prev) => {
      const idx = prev.findIndex((entry) => entry.id === id);
      if (idx === -1) {
        return [...prev, { id, qty: clampQty(qty) }];
      }
      const next = [...prev];
      next[idx] = { id, qty: clampQty(next[idx].qty + qty) };
      return next;
    });
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    if (!PRODUCT_MAP.has(id)) return;
    setItems((prev) => {
      if (!Number.isFinite(qty) || qty <= 0) {
        return prev.filter((entry) => entry.id !== id);
      }
      const clamped = clampQty(qty);
      const idx = prev.findIndex((entry) => entry.id === id);
      if (idx === -1) {
        return [...prev, { id, qty: clamped }];
      }
      const next = [...prev];
      next[idx] = { id, qty: clamped };
      return next;
    });
  }, []);

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const getQty = useCallback(
    (id: number) => items.find((entry) => entry.id === id)?.qty ?? 0,
    [items]
  );

  const detailedItems = useMemo<CartDetailedEntry[]>(() => {
    const list: CartDetailedEntry[] = [];
    for (const entry of items) {
      const product = PRODUCT_MAP.get(entry.id);
      if (!product) continue;
      list.push({
        id: entry.id,
        qty: entry.qty,
        product,
        lineTotal: product.priceValue * entry.qty,
      });
    }
    return list;
  }, [items]);

  const totalItems = useMemo(
    () => detailedItems.reduce((sum, entry) => sum + entry.qty, 0),
    [detailedItems]
  );

  const totalPrice = useMemo(
    () => detailedItems.reduce((sum, entry) => sum + entry.lineTotal, 0),
    [detailedItems]
  );

  const hasStartingPrice = useMemo(
    () => detailedItems.some((entry) => Boolean(entry.product.isStartingPrice)),
    [detailedItems]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      detailedItems,
      hasHydrated,
      totalItems,
      totalPrice,
      hasStartingPrice,
      getQty,
      add,
      setQty,
      remove,
      clear,
    }),
    [
      items,
      detailedItems,
      hasHydrated,
      totalItems,
      totalPrice,
      hasStartingPrice,
      getQty,
      add,
      setQty,
      remove,
      clear,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return ctx;
}

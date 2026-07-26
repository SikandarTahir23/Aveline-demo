import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";

interface CartStore {
  lines: CartLine[];
  addLine: (productId: string, size: string) => void;
  removeLine: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clear: () => void;
}

// Zustand + persist — the primary technical differentiator of this project (§5).
// Selective subscriptions (e.g. useCartStore(s => s.lines.length) in the navbar
// badge) avoid re-rendering unrelated consumers. Persisted to localStorage:
// this is a real deployed site, so persistence is the correct behavior (§5).
export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      lines: [],
      addLine: (productId, size) =>
        set((state) => {
          const existing = state.lines.find(
            (l) => l.productId === productId && l.size === size,
          );
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l === existing ? { ...l, quantity: l.quantity + 1 } : l,
              ),
            };
          }
          return { lines: [...state.lines, { productId, size, quantity: 1 }] };
        }),
      removeLine: (productId, size) =>
        set((state) => ({
          lines: state.lines.filter(
            (l) => !(l.productId === productId && l.size === size),
          ),
        })),
      updateQuantity: (productId, size, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.productId === productId && l.size === size
              ? { ...l, quantity }
              : l,
          ),
        })),
      clear: () => set({ lines: [] }),
    }),
    { name: "aveline-cart" },
  ),
);

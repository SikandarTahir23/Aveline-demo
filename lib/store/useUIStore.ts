import { create } from "zustand";

// Ephemeral UI state — NOT persisted (a reopened tab should never restore an
// open drawer). Kept separate from the domain stores (cart/wishlist) so those
// stay pure data (§5).
interface UIStore {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  // Reviews modal (§6.4) — one shared open state so the sitewide ReviewsTab and
  // the homepage ReviewsSection embed both drive the single modal instance.
  reviewsOpen: boolean;
  openReviews: () => void;
  closeReviews: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  cartOpen: false,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  reviewsOpen: false,
  openReviews: () => set({ reviewsOpen: true }),
  closeReviews: () => set({ reviewsOpen: false }),
}));

import type { Metadata } from "next";
import { WishlistView } from "./WishlistView";

export const metadata: Metadata = {
  title: "Wishlist — AVELINE",
  description: "The pieces you've saved.",
};

export default function WishlistPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
      <header className="mb-12">
        <p className="mb-3 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          Kept For Later
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-5xl">
          Wishlist
        </h1>
      </header>

      <WishlistView />
    </main>
  );
}

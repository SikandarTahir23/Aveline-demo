import type { Metadata } from "next";
import { CartView } from "./CartView";

export const metadata: Metadata = {
  title: "Your Bag — AVELINE",
  description: "Review the pieces in your bag.",
};

export default function CartPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
      <header className="mb-12">
        <p className="mb-3 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          Your Selection
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-5xl">
          Your Bag
        </h1>
      </header>

      <CartView />
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/types";
import { formatAED } from "@/lib/format";
import { ProductGallery } from "./ProductGallery";
import { SizeSelector } from "./SizeSelector";
import { AddToBagButton } from "./AddToBagButton";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { TagChip } from "@/components/ui/TagChip";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

// Product detail composition (§6). Client component so the size selection,
// add-to-bag state machine, and wishlist toggle can share local + store state.
// The server page handles data/metadata/notFound.
export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [size, setSize] = useState<string | null>(null);
  const [needsSize, setNeedsSize] = useState(false);
  const onSale = typeof product.compareAtPriceAED === "number";

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-12 md:px-10">
      {/* Breadcrumb — category links to its landing page (§6.1) */}
      <nav className="mb-10 font-body text-xs uppercase tracking-[0.15em] text-taupe">
        <Link href="/shop" className="hover:text-bone">
          Shop
        </Link>
        <span className="px-2 text-taupe/50">/</span>
        <Link
          href={`/shop/${product.category.toLowerCase()}`}
          className="text-bone hover:text-oxblood-bright"
        >
          {product.category}
        </Link>
      </nav>

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <ProductGallery imageIds={product.imageIds} productName={product.name} />

        {/* Detail column */}
        <div className="md:pt-4">
          {product.tags.length > 0 && (
            <div className="mb-4 flex gap-3">
              {product.tags.map((tag) => (
                <TagChip key={tag} tag={tag} />
              ))}
            </div>
          )}

          <p className="font-body text-xs uppercase tracking-[0.2em] text-taupe">
            {product.category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-bone md:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-body text-lg text-bone">
              {formatAED(product.priceAED)}
            </span>
            {onSale && (
              <span className="font-body text-sm text-taupe line-through">
                {formatAED(product.compareAtPriceAED as number)}
              </span>
            )}
          </div>

          <p className="mt-8 max-w-prose font-body text-sm leading-relaxed text-pewter">
            {product.description}
          </p>

          {/* Size */}
          <div className="mt-10">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-body text-xs uppercase tracking-[0.18em] text-bone">
                Size
              </span>
              <span className="font-body text-xs uppercase tracking-[0.15em] text-taupe">
                {product.colorway}
              </span>
            </div>
            <SizeSelector
              sizes={product.sizes}
              selected={size}
              onSelect={(s) => {
                setSize(s);
                setNeedsSize(false);
              }}
            />
            {needsSize && (
              <p className="mt-3 font-body text-xs text-oxblood-bright">
                Please select a size to continue.
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex items-stretch gap-3">
            <div className="flex-1">
              <AddToBagButton
                productId={product.id}
                size={size}
                onNeedSize={() => setNeedsSize(true)}
              />
            </div>
            <WishlistButton
              productId={product.id}
              productName={product.name}
              className="aspect-square w-14 flex-none border border-pewter/30 hover:border-bone"
            />
          </div>

          {/* Materials */}
          <dl className="mt-12 space-y-4 border-t border-pewter/15 pt-8">
            <div className="flex justify-between gap-6">
              <dt className="font-body text-xs uppercase tracking-[0.15em] text-taupe">
                Materials
              </dt>
              <dd className="text-right font-body text-sm text-bone">
                {product.materials.join(" · ")}
              </dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="font-body text-xs uppercase tracking-[0.15em] text-taupe">
                Colourway
              </dt>
              <dd className="text-right font-body text-sm text-bone">
                {product.colorway}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related rail — reveals on scroll (§8 sitewide scope) */}
      {related.length > 0 && (
        <section className="mt-28">
          <Reveal>
            <h2 className="mb-10 font-display text-2xl text-bone md:text-3xl">
              You may also like
            </h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {related.map((p) => (
              <RevealItem key={p.id}>
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}
    </main>
  );
}

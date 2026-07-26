import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { formatAED } from "@/lib/format";
import { productHref } from "@/lib/products";
import { TagChip } from "./TagChip";
import { WishlistButton } from "./WishlistButton";

// Product card (§2): CSS hover-swap crossfade to the second angle (§8 [CSS]),
// tag micro-labels, name + price with sale strikethrough. The image + meta link
// to the PDP; the wishlist heart is a sibling overlay (never nested in the
// anchor — an interactive control inside <a> is invalid HTML).
export function ProductCard({ product }: { product: Product }) {
  const [primary, secondary] = product.imageIds;
  const onSale = typeof product.compareAtPriceAED === "number";

  return (
    <div className="group relative">
      {/* Wishlist heart — overlays the image, outside the PDP link. */}
      <div className="absolute right-3 top-3 z-10">
        <WishlistButton productId={product.id} productName={product.name} />
      </div>

      {/* Accessible name derives from the visible category/name/price + the
          image alt — no aria-label, which would otherwise diverge from the
          visible text and trip label-content-name-mismatch (§10). */}
      <Link href={productHref(product.slug)} className="block">
        {/* Image frame — 3:4 portrait. Two stacked images; secondary fades in on
            hover. Pure CSS crossfade, reduced-motion safe. */}
        <div className="relative aspect-[3/4] overflow-hidden bg-noir-surface">
          <Image
            src={imageSrc(primary)}
            alt={`${product.name} in ${product.colorway}`}
            fill
            unoptimized={IMAGE_UNOPTIMIZED}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
          {secondary && (
            <Image
              src={imageSrc(secondary)}
              alt=""
              aria-hidden
              fill
              unoptimized={IMAGE_UNOPTIMIZED}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 motion-reduce:transition-none"
            />
          )}

          {/* Tags, top-left. onDark variant → oxblood-bright text (§1.1). */}
          {product.tags.length > 0 && (
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {product.tags.map((tag) => (
                <TagChip key={tag} tag={tag} />
              ))}
            </div>
          )}
        </div>

        {/* Meta */}
        <div className="mt-4 space-y-1">
          <p className="font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
            {product.gender} · {product.category}
          </p>
          {/* h2 (not h3): on catalog/category pages the card title follows the
              page h1 directly with no intervening h2 — an h3 there is a level
              skip (§10 heading-order). h2 stays valid under the home sections'
              own h2 headings too, since equal levels don't break order. */}
          <h2 className="font-display text-lg leading-snug text-bone">
            {product.name}
          </h2>
          <div className="flex items-baseline gap-2">
            <span className="font-body text-sm text-bone">
              {formatAED(product.priceAED)}
            </span>
            {onSale && (
              <span className="font-body text-xs text-taupe line-through">
                {formatAED(product.compareAtPriceAED as number)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}

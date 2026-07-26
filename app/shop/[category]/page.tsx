import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryContent, getCategoryBySlug } from "@/lib/categories";
import { getProductsByCategory } from "@/lib/products";
import { CategoryHero } from "@/components/hero/CategoryHero";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

// Category landing pages (§6.1): one per category at /shop/[category] — each
// with its own hero, editorial line, and URL. Reuses the existing ProductCard +
// getProductsByCategory; no new catalog logic, just a new entry point into it.
// Coexists with the product route at /shop/product/[slug] (§6).

// A representative above-the-fold hero image per category (shares the licensed
// product/editorial photography set).
const CATEGORY_HERO_IMAGE: Record<string, string> = {
  outerwear: "pr14-a",
  tailoring: "pr3-a",
  dresses: "pr2-a",
  knitwear: "pr4-a",
  accessories: "pr10-a",
};

export function generateStaticParams() {
  return categoryContent.map((c) => ({ category: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const content = getCategoryBySlug(params.category);
  if (!content) return { title: "Not found — AVELINE" };
  return {
    title: `${content.category} — AVELINE`,
    description: content.description,
  };
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const content = getCategoryBySlug(params.category);
  if (!content) notFound();

  const products = getProductsByCategory(content.category);

  return (
    <main>
      <CategoryHero
        category={content.category}
        tagline={content.tagline}
        description={content.description}
        imageId={CATEGORY_HERO_IMAGE[content.slug] ?? "pr1-a"}
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <p className="font-body text-xs uppercase tracking-[0.15em] text-taupe">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          <Link
            href="/shop"
            className="shrink-0 font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
          >
            All categories →
          </Link>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </main>
  );
}

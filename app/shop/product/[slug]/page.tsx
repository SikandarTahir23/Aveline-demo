import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import { ProductDetail } from "@/components/product/ProductDetail";

// Static catalog → prerender every product page at build.
// Route: /shop/product/[slug] (§6) — moved down a level so it can coexist with
// the /shop/[category] landing pages (two dynamic segments can't share a level).
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Not found — AVELINE" };
  return {
    title: `${product.name} — AVELINE`,
    description: product.description,
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  return <ProductDetail product={product} related={related} />;
}

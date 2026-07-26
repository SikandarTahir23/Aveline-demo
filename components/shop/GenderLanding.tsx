import { CategoryHero } from "@/components/hero/CategoryHero";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { getProductsByGender } from "@/lib/products";
import type { GenderContent } from "@/lib/genders";

// Gender landing page body (§6.5). Shared by /men, /women, /unisex: the same
// CategoryHero grammar as the category pages, then that gender's products fed
// into ShopCatalog — which carries the EXISTING category filter bar, so gender
// and category compose as two independent filters with no new logic.
export function GenderLanding({ content }: { content: GenderContent }) {
  const products = getProductsByGender(content.gender);

  return (
    <main>
      <CategoryHero
        category={content.gender}
        tagline={content.tagline}
        description={content.description}
        imageId={content.imageId}
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <ShopCatalog products={products} />
      </section>
    </main>
  );
}

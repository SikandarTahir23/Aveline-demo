import type { CategoryContent, ProductCategory } from "@/types";

// Category landing-page content (§6.1) — one entry per category, each with its
// own hero tagline + editorial story. Adapted onto AVELINE's actual apparel
// categories (not the reference template's footwear ranges).
export const categoryContent: CategoryContent[] = [
  {
    slug: "outerwear",
    category: "Outerwear",
    tagline: "Structure for the season ahead",
    description:
      "Coats and jackets built on considered proportions, cut to outlast a single winter.",
  },
  {
    slug: "tailoring",
    category: "Tailoring",
    tagline: "Precision, not stiffness",
    description:
      "Blazers, trousers, and skirts tailored for a shape that moves with you, not against you.",
  },
  {
    slug: "dresses",
    category: "Dresses",
    tagline: "Fluid by design",
    description: "Silk and georgette pieces cut for movement, finished by hand.",
  },
  {
    slug: "knitwear",
    category: "Knitwear",
    tagline: "Fine gauge, quietly luxurious",
    description: "Cashmere and merino knitwear in a close, considered cut.",
  },
  {
    slug: "accessories",
    category: "Accessories",
    tagline: "The finishing detail",
    description:
      "Leather goods and silk accessories made to be worn for years, not seasons.",
  },
];

// The five categories, in display order (§3 / §6 filter bar). Derived from
// categoryContent so the two never drift. Shop's ?category= guard uses this.
export const categories: ProductCategory[] = categoryContent.map((c) => c.category);

// Look up a category's landing content by URL slug (§6.1 route param).
export function getCategoryBySlug(slug: string): CategoryContent | undefined {
  return categoryContent.find((c) => c.slug === slug);
}

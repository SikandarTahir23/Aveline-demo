import type { Gender } from "@/types";

// Gender landing-page content (§6.5) — /men, /women, /unisex. Parallel to
// categoryContent (§6.1): one entry per gender with its own hero copy and a
// representative above-the-fold image. Gender is a top-level axis, independent
// of and composable with the category filter bar on each page.
export interface GenderContent {
  slug: string; // URL segment, e.g. 'men' → /men (top-level, NOT /shop/men)
  gender: Gender;
  tagline: string; // short editorial eyebrow for the hero
  description: string; // 1-2 sentence gender story
  imageId: string; // above-the-fold hero image (shares the product image set)
}

export const genderContent: GenderContent[] = [
  {
    slug: "men",
    gender: "Men",
    tagline: "Considered, not loud",
    description:
      "Outerwear, tailoring, and knitwear cut for a restrained, modern wardrobe — built to be worn hard and kept for years.",
    imageId: "pr15-a",
  },
  {
    slug: "women",
    gender: "Women",
    tagline: "Fluid, precise, unhurried",
    description:
      "Dresses, tailoring, and fine-gauge knitwear cut for movement — pieces that hold their line season after season.",
    imageId: "pr2-a",
  },
  {
    slug: "unisex",
    gender: "Unisex",
    tagline: "Cut for everyone",
    description:
      "Pieces designed without a gendered fit in mind — essentials and accessories that read the same on any body.",
    imageId: "pr1-a",
  },
];

// Look up a gender's landing content by URL slug (§6.5 route).
export function getGenderBySlug(slug: string): GenderContent | undefined {
  return genderContent.find((g) => g.slug === slug);
}

import type { Gender, Product } from "@/types";

// Static catalog (spec §4) — 17 products across all 5 categories, AED pricing in a
// genuine luxury register. Descriptions are full editorial copy in the brand voice;
// imageIds map to placeholders in /public/images (min 2 each for hover-swap, §1/§8).
// Phase 8 (§6.5): every product carries a `gender`; pr15–pr17 are Men's pieces so
// /men lands on a populated grid (Men at 5, not a thin category).
export const products: Product[] = [
  {
    id: "pr1",
    slug: "wool-cashmere-overcoat-noir",
    name: "Wool-Cashmere Overcoat",
    category: "Outerwear",
    gender: "Unisex",
    priceAED: 4200,
    colorway: "Noir",
    materials: ["90% Wool", "10% Cashmere"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A structured single-breasted overcoat cut from a heavyweight wool-cashmere blend. The shoulder is softly padded and the body falls clean to just below the knee, holding its line without stiffness. Finished with horn buttons and a deep back vent for movement.",
    tags: ["New"],
    featured: true,
    imageIds: ["pr1-a", "pr1-b"],
  },
  {
    id: "pr2",
    slug: "silk-slip-dress-oxblood",
    name: "Silk Slip Dress",
    category: "Dresses",
    gender: "Women",
    priceAED: 1850,
    colorway: "Oxblood",
    materials: ["100% Silk"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Bias-cut silk that moves with the body, finished with a hand-rolled hem and adjustable straps. The weight of the fabric gives it a fluid drape that skims rather than clings. An evening piece that reads quietly, not loudly.",
    tags: ["Limited"],
    featured: true,
    imageIds: ["pr2-a", "pr2-b"],
  },
  {
    id: "pr3",
    slug: "tailored-wool-blazer-charcoal",
    name: "Tailored Wool Blazer",
    category: "Tailoring",
    gender: "Men",
    priceAED: 3100,
    colorway: "Charcoal",
    materials: ["100% Wool"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A sharply structured blazer built on a canvassed chest for a shape that holds through wear. Notched lapels, a suppressed waist, and functional cuff buttons. Cut to layer over knitwear or wear to the skin.",
    tags: [],
    featured: true,
    imageIds: ["pr3-a", "pr3-b"],
  },
  {
    id: "pr4",
    slug: "ribbed-cashmere-knit-bone",
    name: "Ribbed Cashmere Knit",
    category: "Knitwear",
    gender: "Unisex",
    priceAED: 1450,
    compareAtPriceAED: 1750,
    colorway: "Bone",
    materials: ["100% Cashmere"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A fine-gauge ribbed knit in undyed cashmere, cut close without clinging. The rib runs the full length of the body for a lengthening line. Soft enough to wear alone, fine enough to layer under tailoring.",
    tags: ["Sale"],
    imageIds: ["pr4-a", "pr4-b"],
  },
  {
    id: "pr5",
    slug: "leather-belt-oxblood",
    name: "Full-Grain Leather Belt",
    category: "Accessories",
    gender: "Unisex",
    priceAED: 680,
    colorway: "Oxblood",
    materials: ["Full-grain leather", "Brass hardware"],
    sizes: ["S", "M", "L"],
    description:
      "Vegetable-tanned leather that deepens in tone with wear, finished with a solid brass buckle that patinas over time. Edges are burnished by hand. A piece meant to outlast the season it was bought in.",
    tags: [],
    imageIds: ["pr5-a", "pr5-b"],
  },
  {
    id: "pr6",
    slug: "wide-leg-trouser-noir",
    name: "Wide-Leg Wool Trouser",
    category: "Tailoring",
    gender: "Women",
    priceAED: 1650,
    colorway: "Noir",
    materials: ["100% Wool"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A fluid, high-waisted trouser with a single pleat and a break-free hem. The wide leg falls straight from the hip for a long, uninterrupted line. Tailored to sit at the natural waist and stay there.",
    tags: [],
    imageIds: ["pr6-a", "pr6-b"],
  },
  {
    id: "pr7",
    slug: "quilted-leather-jacket-noir",
    name: "Quilted Leather Jacket",
    category: "Outerwear",
    gender: "Unisex",
    priceAED: 5400,
    colorway: "Noir",
    materials: ["Lambskin leather"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Diamond-quilted lambskin over a fitted silhouette, finished with horn buttons and a stand collar. The leather is supple from the first wear and softens further with time. Lined in silk for an easy pull-on.",
    tags: ["Limited"],
    featured: true,
    imageIds: ["pr7-a", "pr7-b"],
  },
  {
    id: "pr8",
    slug: "silk-blouse-bone",
    name: "Silk Georgette Blouse",
    category: "Dresses",
    gender: "Women",
    priceAED: 1250,
    colorway: "Bone",
    materials: ["100% Silk Georgette"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A fluid georgette blouse with a French seam finish throughout and a concealed placket. The fabric is sheer enough to move and opaque enough to wear alone. Cut relaxed through the body with a soft, rounded collar.",
    tags: [],
    imageIds: ["pr8-a", "pr8-b"],
  },
  {
    id: "pr9",
    slug: "merino-turtleneck-charcoal",
    name: "Fine Merino Turtleneck",
    category: "Knitwear",
    gender: "Men",
    priceAED: 890,
    colorway: "Charcoal",
    materials: ["100% Merino Wool"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A close, fine-gauge turtleneck in extra-fine merino, cut for tailoring underneath. The neck folds cleanly without bulk and the body stays flat under a jacket. A foundation piece in the truest sense.",
    tags: [],
    imageIds: ["pr9-a", "pr9-b"],
  },
  {
    id: "pr10",
    slug: "structured-tote-oxblood",
    name: "Structured Leather Tote",
    category: "Accessories",
    gender: "Women",
    priceAED: 2400,
    colorway: "Oxblood",
    materials: ["Saffiano leather"],
    sizes: ["One Size"],
    description:
      "A structured tote in saffiano-textured leather with a detachable pouch and a magnetic closure. The scratch-resistant grain holds its shape day to day. Sized to carry a laptop without looking like it was built to.",
    tags: ["New"],
    featured: true,
    imageIds: ["pr10-a", "pr10-b"],
  },
  {
    id: "pr11",
    slug: "pleated-midi-skirt-noir",
    name: "Pleated Wool Midi Skirt",
    category: "Tailoring",
    gender: "Women",
    priceAED: 1380,
    colorway: "Noir",
    materials: ["100% Wool"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Knife-pleated from a fluid wool that holds its line in motion and settles back cleanly. The pleats are set from a flat waistband for a smooth hip. Falls to mid-calf, the most versatile length in the wardrobe.",
    tags: [],
    imageIds: ["pr11-a", "pr11-b"],
  },
  {
    id: "pr12",
    slug: "trench-coat-bone",
    name: "Cotton Gabardine Trench",
    category: "Outerwear",
    gender: "Unisex",
    priceAED: 3600,
    compareAtPriceAED: 4100,
    colorway: "Bone",
    materials: ["100% Cotton Gabardine"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A double-breasted trench in tightly woven gabardine, storm-flapped and belted at the waist. The weave sheds light rain and the shape holds through a full day of wear. A classic cut without the costume.",
    tags: ["Sale"],
    imageIds: ["pr12-a", "pr12-b"],
  },
  {
    id: "pr13",
    slug: "silk-scarf-oxblood",
    name: "Hand-Rolled Silk Scarf",
    category: "Accessories",
    gender: "Unisex",
    priceAED: 520,
    colorway: "Oxblood",
    materials: ["100% Silk Twill"],
    sizes: ["One Size"],
    description:
      "Printed silk twill with a hand-rolled edge, finished in-house. The twill weave gives weight and a soft sheen that holds a knot. A single accessory that carries a whole outfit.",
    tags: [],
    imageIds: ["pr13-a", "pr13-b"],
  },
  {
    id: "pr14",
    slug: "cashmere-wrap-coat-charcoal",
    name: "Cashmere Wrap Coat",
    category: "Outerwear",
    gender: "Women",
    priceAED: 6100,
    colorway: "Charcoal",
    materials: ["100% Cashmere"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "An unstructured wrap coat in double-faced cashmere, closed with a single tie and no buttons. The double-faced construction means no lining and no hard edges — just weight and warmth. The quietest luxury in the collection.",
    tags: ["Limited", "New"],
    featured: true,
    imageIds: ["pr14-a", "pr14-b"],
  },
  // ── Phase 8 (§6.5): Men's pieces so /men isn't a thin grid — Men at 5 total ──
  {
    id: "pr15",
    slug: "wool-field-overshirt-charcoal",
    name: "Wool Field Overshirt",
    category: "Outerwear",
    gender: "Men",
    priceAED: 2200,
    colorway: "Charcoal",
    materials: ["100% Wool"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A mid-weight overshirt built to layer, cut with a straight, unfussy shoulder and a squared hem. Two chest pockets, corozo buttons, and enough room to sit over a crewneck. The piece that bridges a shirt and a jacket.",
    tags: ["New"],
    imageIds: ["pr15-a", "pr15-b"],
  },
  {
    id: "pr16",
    slug: "cotton-poplin-shirt-bone",
    name: "Cotton Poplin Shirt",
    category: "Tailoring",
    gender: "Men",
    priceAED: 950,
    colorway: "Bone",
    materials: ["100% Cotton Poplin"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A crisp poplin shirt with a clean point collar, cut close but not tight through the body. Mother-of-pearl buttons and a single-needle finish at every seam. Sharp enough for tailoring, easy enough to wear open.",
    tags: [],
    imageIds: ["pr16-a", "pr16-b"],
  },
  {
    id: "pr17",
    slug: "merino-crewneck-noir",
    name: "Merino Crewneck Sweater",
    category: "Knitwear",
    gender: "Men",
    priceAED: 1150,
    colorway: "Noir",
    materials: ["100% Merino Wool"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A fine-gauge crewneck in worsted merino, built to layer under the field overshirt or wear on its own. Ribbed collar, cuffs, and hem hold their shape wash after wash. A quiet foundation piece for cold months.",
    tags: [],
    imageIds: ["pr17-a", "pr17-b"],
  },
];

// Canonical product-detail URL builder (spec §6). The route moved from
// /shop/[slug] to /shop/product/[slug] once /shop/[category] was introduced —
// two dynamic segments can't share a path level. Every product link routes
// through this so the next such move is one edit, not a silent-404 hunt.
export function productHref(slug: string): string {
  return `/shop/product/${slug}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

// Related products: same category first, then fill from the rest, excluding
// the current product. Deterministic (catalog order), capped at `limit`.
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

// New Arrivals (§6 home section 2): New-tagged pieces, in catalog order (no date
// field in the model, so tag membership is the honest, deterministic signal).
export function getNewArrivals(): Product[] {
  return products.filter((p) => p.tags.includes("New"));
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

// Gender landing pages (§6.5). Gender and category are independent, composable
// filters over the same array — this pre-filters by gender; ShopCatalog's
// existing category filter bar narrows further within the page.
export function getProductsByGender(gender: Gender): Product[] {
  return products.filter((p) => p.gender === gender);
}

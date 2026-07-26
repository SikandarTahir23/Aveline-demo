// AVELINE domain types (spec §3)

export type ProductCategory =
  | "Outerwear"
  | "Tailoring"
  | "Dresses"
  | "Knitwear"
  | "Accessories";

export type ProductTag = "New" | "Limited" | "Sale" | "SoldOut";

// Phase 8 (§6.5) — gender landing pages (/men, /women, /unisex).
export type Gender = "Men" | "Women" | "Unisex";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  gender: Gender; // Phase 8 (§6.5)
  priceAED: number;
  compareAtPriceAED?: number; // for Sale tag / strikethrough pricing
  description: string;
  materials: string[];
  sizes: string[];
  colorway: string;
  tags: ProductTag[];
  featured?: boolean;
  imageIds: string[]; // maps to /public/images set, min 2 for hover-swap
}

export interface CartLine {
  productId: string;
  size: string;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  address: string;
  city: string;
  emirate: string;
  phone: string;
}

export type DeliveryMethod = "Standard" | "Express";

export interface CheckoutState {
  step: 1 | 2 | 3 | 4;
  shipping?: ShippingDetails;
  delivery?: DeliveryMethod;
  paymentIntentClientSecret?: string;
}

// Category landing pages (§6.1) — each category gets its own hero + editorial line.
export interface CategoryContent {
  slug: string; // URL-safe, e.g. 'outerwear'
  category: ProductCategory;
  tagline: string; // short editorial line for the category hero
  description: string; // 1-2 sentence category story
}

// FAQs (§6.2) — grouped by topic, accordion.
export type FAQTopic =
  | "Orders & Shipping"
  | "Returns & Exchanges"
  | "Sizing & Fit"
  | "Payment & Security"
  | "Materials & Care";

export interface FAQItem {
  id: string;
  topic: FAQTopic;
  question: string;
  answer: string;
}

// Reviews system (§6.4) — static data, aggregate computed (never hardcoded).
export interface Review {
  id: string;
  reviewerInitials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  category?: ProductCategory; // which range the review relates to, optional
  verified: boolean;
  photoId?: string; // optional — only some reviews carry a customer photo
}

export interface ReviewAggregate {
  average: number; // computed, never hardcoded — see §6.4
  total: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

// Phase 8 (§6.7) — simulated account identity. No real backend; login accepts
// any valid-looking credentials and only records this identity.
export interface User {
  name: string;
  email: string;
}

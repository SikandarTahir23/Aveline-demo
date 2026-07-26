import type { Review, ReviewAggregate } from "@/types";

// Review data (§6.4). Deliberately modest — 13 reviews, average COMPUTED from
// the data (never hardcoded), yielding an honest ~4.6. A boutique luxury brand
// claiming the reference site's "7,518 reviews" would be the least believable
// thing on the site; scale is rebuilt to stay honest (§9, §12 item 16).
//
// A subset carry photoId → the modal's customer-photo grid (review-* stock IDs
// in /public/images, distinct from product imagery).
export const reviews: Review[] = [
  {
    id: "r1",
    reviewerInitials: "R.M.",
    rating: 5,
    category: "Outerwear",
    verified: true,
    photoId: "review-1",
    quote:
      "The wool-cashmere overcoat is worth every dirham — cut beautifully, and it doesn’t feel like anything else in my closet.",
  },
  {
    id: "r2",
    reviewerInitials: "A.H.",
    rating: 4,
    category: "Dresses",
    verified: true,
    quote:
      "Ordered the silk slip dress for an event — fit needed one size down from usual, but the fabric and finish are excellent.",
  },
  {
    id: "r3",
    reviewerInitials: "N.O.",
    rating: 5,
    category: "Tailoring",
    verified: true,
    photoId: "review-2",
    quote:
      "My third piece from AVELINE. The tailoring is genuinely considered — nothing feels rushed.",
  },
  {
    id: "r4",
    reviewerInitials: "J.F.",
    rating: 5,
    category: "Knitwear",
    verified: true,
    quote:
      "Cashmere knit is exactly as described — fine gauge, doesn’t pill after wear.",
  },
  {
    id: "r5",
    reviewerInitials: "L.C.",
    rating: 5,
    category: "Accessories",
    verified: true,
    photoId: "review-3",
    quote:
      "Packaging alone felt like an occasion. The belt itself is even better.",
  },
  {
    id: "r6",
    reviewerInitials: "M.A.",
    rating: 4,
    category: "Tailoring",
    verified: true,
    quote:
      "Sizing ran slightly generous on the trouser — would recommend true to size, not up.",
  },
  {
    id: "r7",
    reviewerInitials: "K.D.",
    rating: 5,
    category: "Outerwear",
    verified: true,
    photoId: "review-4",
    quote: "The trench is the piece I reach for every single week now.",
  },
  {
    id: "r8",
    reviewerInitials: "S.B.",
    rating: 4,
    category: "Dresses",
    verified: false,
    quote:
      "Beautiful silk blouse, though delivery took a touch longer than expected.",
  },
  {
    id: "r9",
    reviewerInitials: "F.A.",
    rating: 5,
    category: "Accessories",
    verified: true,
    photoId: "review-5",
    quote: "The tote has held up daily for months — structure hasn’t budged.",
  },
  {
    id: "r10",
    reviewerInitials: "T.R.",
    rating: 5,
    category: "Knitwear",
    verified: true,
    quote: "Genuinely fine-gauge, not the bulky kind. Layers well under tailoring.",
  },
  {
    id: "r11",
    reviewerInitials: "H.Q.",
    rating: 5,
    verified: true,
    quote: "First order, already planning the next.",
  },
  {
    id: "r12",
    reviewerInitials: "D.F.",
    rating: 3,
    category: "Dresses",
    verified: true,
    quote: "Quality is there, though I wish the size range went one size smaller.",
  },
  {
    id: "r13",
    reviewerInitials: "P.N.",
    rating: 5,
    category: "Outerwear",
    verified: true,
    photoId: "review-6",
    quote:
      "The wrap coat is stunning in person — better than the photos, if anything.",
  },
];

export function getReviewAggregate(data: Review[]): ReviewAggregate {
  const total = data.length;
  const sum = data.reduce((acc, r) => acc + r.rating, 0);
  const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<
    1 | 2 | 3 | 4 | 5,
    number
  >;
  data.forEach((r) => {
    breakdown[r.rating]++;
  });
  return { average: Math.round((sum / total) * 10) / 10, total, breakdown };
}

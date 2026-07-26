import type { Metadata } from "next";
import { GenderLanding } from "@/components/shop/GenderLanding";
import { getGenderBySlug } from "@/lib/genders";

// /women (§6.5) — top-level route, NOT nested under /shop/[category].
const content = getGenderBySlug("women")!;

export const metadata: Metadata = {
  title: "Women — AVELINE",
  description: content.description,
};

export default function WomenPage() {
  return <GenderLanding content={content} />;
}

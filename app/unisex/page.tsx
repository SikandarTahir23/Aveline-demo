import type { Metadata } from "next";
import { GenderLanding } from "@/components/shop/GenderLanding";
import { getGenderBySlug } from "@/lib/genders";

// /unisex (§6.5) — top-level route, NOT nested under /shop/[category].
const content = getGenderBySlug("unisex")!;

export const metadata: Metadata = {
  title: "Unisex — AVELINE",
  description: content.description,
};

export default function UnisexPage() {
  return <GenderLanding content={content} />;
}

import type { Metadata } from "next";
import { GenderLanding } from "@/components/shop/GenderLanding";
import { getGenderBySlug } from "@/lib/genders";

// /men (§6.5) — top-level route, NOT nested under /shop/[category] (that would
// collide with the existing dynamic segment).
const content = getGenderBySlug("men")!;

export const metadata: Metadata = {
  title: "Men — AVELINE",
  description: content.description,
};

export default function MenPage() {
  return <GenderLanding content={content} />;
}

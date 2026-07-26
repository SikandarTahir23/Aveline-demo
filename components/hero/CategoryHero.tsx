"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";

// Category landing hero (§6.1) — a smaller-scale variant of the homepage hero:
// same staged-cascade grammar (§8), but no floating product card and a shorter
// ~500ms total sequence, appropriate for a secondary entry point. Background
// image carries `priority` since it's above the fold on its own page.
// Reduced motion collapses the cascade to a plain fade.

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export function CategoryHero({
  category,
  tagline,
  description,
  imageId,
}: {
  category: string;
  tagline: string;
  description: string;
  imageId: string;
}) {
  const reduce = useReducedMotion();

  const v = (full: Variants): Variants =>
    reduce
      ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.001 } } }
      : full;

  return (
    <section className="relative overflow-hidden border-b border-pewter/10">
      {/* Background image + legibility scrim. */}
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={imageSrc(imageId)}
          alt=""
          fill
          priority
          unoptimized={IMAGE_UNOPTIMIZED}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/85 to-noir/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-6 py-20 md:px-10 md:py-28"
      >
        <motion.p
          variants={v(rise)}
          className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright"
        >
          {tagline}
        </motion.p>
        <motion.h1
          variants={v(rise)}
          className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-tight text-bone text-balance md:text-6xl"
        >
          {category}
        </motion.h1>
        <motion.p
          variants={v(rise)}
          className="mt-5 max-w-md font-body text-base leading-relaxed text-taupe"
        >
          {description}
        </motion.p>
      </motion.div>
    </section>
  );
}

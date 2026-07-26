"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { formatAED } from "@/lib/format";
import { getProductBySlug, productHref } from "@/lib/products";
import { ButtonLink } from "@/components/ui/Button";

// Staged-cascade hero with floating product card + Ken Burns zoom (§1, §8).
//
// Orchestration (§8 [Motion] — variants + staggerChildren, the exact case the
// library is for): eyebrow → headline → subhead → CTAs → floating product card
// (scale 0.96→1) last, full sequence under ~900ms. The hero image runs a slow
// scale(1→1.04) over ~20s ([CSS], GPU transform only). Reduced motion collapses
// the cascade to a plain fade and freezes the Ken Burns zoom.

// The floating card features the collection's signature overcoat.
const HERO_PRODUCT_SLUG = "wool-cashmere-overcoat-noir";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const cardRise: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 24 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function HeroSection() {
  const reduce = useReducedMotion();
  const product = getProductBySlug(HERO_PRODUCT_SLUG);

  // Reduced motion: single fade, no directional/scale movement.
  const v = (full: Variants): Variants =>
    reduce
      ? {
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.001 } },
        }
      : full;

  return (
    <section className="relative overflow-hidden border-b border-pewter/10">
      {/* Background image — slow Ken Burns zoom (§8 [CSS], ~20s, transform only). */}
      <div className="absolute inset-0" aria-hidden>
        <div className="hero-kenburns absolute inset-0 motion-reduce:animate-none">
          <Image
            src={imageSrc("pr7-a")}
            alt=""
            fill
            priority
            unoptimized={IMAGE_UNOPTIMIZED}
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {/* Legibility scrim — noir wash left-to-transparent so headline holds AA. */}
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/85 to-noir/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid min-h-[88vh] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-[1.1fr_0.9fr]"
      >
        {/* Copy column */}
        <div className="max-w-xl">
          <motion.p
            variants={v(rise)}
            className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright"
          >
            Autumn / Winter Collection
          </motion.p>
          <motion.h1
            variants={v(rise)}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-bone text-balance sm:text-6xl lg:text-7xl"
          >
            Considered design.
            <br />
            Uncompromising craft.
          </motion.h1>
          <motion.p
            variants={v(rise)}
            className="mt-6 max-w-md font-body text-base leading-relaxed text-taupe"
          >
            Outerwear, tailoring, and evening pieces cut from the finest wools,
            cashmere, and silk — made to be kept, not replaced.
          </motion.p>
          <motion.div
            variants={v(rise)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="/shop">Explore the collection</ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              Our story
            </ButtonLink>
          </motion.div>
        </div>

        {/* Floating product card — enters last (scale 0.96→1). */}
        {product && (
          <motion.div
            variants={v(cardRise)}
            className="justify-self-center lg:justify-self-end"
          >
            {/* Visible category/name/price + image alt form the accessible
                name; an aria-label here would diverge from that text (§10). */}
            <Link
              href={productHref(product.slug)}
              className="group block w-64 sm:w-72"
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-pewter/15 bg-noir-surface shadow-2xl shadow-black/40">
                <Image
                  src={imageSrc(product.imageIds[0])}
                  alt={`${product.name} in ${product.colorway}`}
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="288px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <div>
                  <p className="font-body text-[0.65rem] uppercase tracking-[0.15em] text-taupe">
                    {product.category}
                  </p>
                  <h2 className="mt-1 font-display text-lg text-bone">
                    {product.name}
                  </h2>
                </div>
                <span className="flex-none font-body text-sm text-bone">
                  {formatAED(product.priceAED)}
                </span>
              </div>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

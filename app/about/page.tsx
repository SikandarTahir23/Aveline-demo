import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";

// About (§6): brand story, materials/craft philosophy, and the mandatory
// disclosure block (§9) — including the explicit test-mode payment line and the
// stock-photography credit. Server component; Reveal wrappers are client islands.

export const metadata: Metadata = {
  title: "About — AVELINE",
  description:
    "The AVELINE philosophy — considered materials, honest construction, and garments made to be kept.",
};

// Craft philosophy pillars (§6). Feedback/emphasis routes through copy + the
// single oxblood accent, no extra system colors (§1).
const PILLARS: { title: string; body: string }[] = [
  {
    title: "The cloth first",
    body: "Every piece begins with the material. We work with wool, cashmere, and silk from mills that have refined a single craft across generations — never a substitute chosen to hit a price.",
  },
  {
    title: "Honest construction",
    body: "Canvassed chests, French seams, hand-rolled hems, burnished edges. The details you don't see are the ones that decide whether a garment lasts a season or a decade.",
  },
  {
    title: "Made to be kept",
    body: "No trend cycles, no disposable drops. We design a short, considered collection meant to stay in a wardrobe and improve with wear, not be replaced by the next.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* ── Editorial hero ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-28 text-center md:px-10 md:pt-36">
        <Reveal>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
            Our story
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] text-bone text-balance md:text-6xl">
            A house built on fewer, better things.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl font-body text-base leading-relaxed text-taupe">
            AVELINE is a fashion house with a single conviction: that a wardrobe
            should be small, considered, and made to last. We would rather make
            one overcoat properly than ten that don&rsquo;t deserve the wool.
          </p>
        </Reveal>
      </section>

      {/* ── Wide feature image ───────────────────────────────────────── */}
      <Reveal>
        <div className="relative mx-auto aspect-[16/9] max-w-6xl overflow-hidden bg-noir-surface md:aspect-[21/9]">
          <Image
            src={imageSrc("pr14-a")}
            alt="AVELINE cashmere wrap coat, editorial"
            fill
            unoptimized={IMAGE_UNOPTIMIZED}
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
      </Reveal>

      {/* ── Craft philosophy ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
              Craft philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
              How a piece earns its place.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.1}>
              <div className="border-t border-pewter/20 pt-6">
                <h3 className="font-display text-xl text-bone">{pillar.title}</h3>
                <p className="mt-4 font-body text-sm leading-relaxed text-taupe">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Materials collage + claim ────────────────────────────────── */}
      <section className="border-y border-pewter/10 bg-noir-surface/30">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 md:py-32">
          <Reveal>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
              Materials
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-bone text-balance md:text-4xl">
              We name every fibre, because it matters.
            </h2>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-taupe">
              A garment is only as honest as what it&rsquo;s made from. Our
              overcoats are wool and cashmere, our evening pieces pure silk, our
              knitwear full cashmere or extra-fine merino — stated plainly on
              every product, never hidden behind a blend percentage no one reads.
            </p>
            <ButtonLink href="/shop" className="mt-8">
              Explore the collection
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-noir">
                <Image
                  src={imageSrc("pr4-a")}
                  alt="Ribbed cashmere knit, detail"
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden bg-noir">
                <Image
                  src={imageSrc("pr2-a")}
                  alt="Silk slip dress, detail"
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Mandatory disclosure block (§9) ──────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-24 md:px-10">
        <Reveal>
          <div className="border border-pewter/20 bg-noir-surface/40 p-8 md:p-10">
            <h2 className="font-body text-xs uppercase tracking-[0.25em] text-oxblood-bright">
              A note on this project
            </h2>
            <div className="mt-5 space-y-4 font-body text-sm leading-relaxed text-taupe">
              <p>
                AVELINE is a portfolio showcase highlighting e-commerce design
                and engineering craft. Products, pricing, and brand story are
                illustrative — there is no real fashion house behind this name,
                and no garment described here can be purchased.
              </p>
              <p>
                <span className="text-bone">
                  Checkout runs in secure test mode.
                </span>{" "}
                Payment is handled by Stripe in test mode only — no real card is
                charged and no real transaction is ever processed. The
                integration is genuine, but it moves no money.
              </p>
              <p className="text-xs text-taupe">
                Product photography is placeholder artwork standing in for
                licensed stock imagery; it does not depict real AVELINE garments.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

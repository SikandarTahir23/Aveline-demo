import Link from "next/link";
import Image from "next/image";
import { HeroSection } from "@/components/hero/HeroSection";
import { NewArrivalsRail } from "@/components/home/NewArrivalsRail";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { NewsletterBanner } from "@/components/home/NewsletterBanner";
import { getFeaturedProducts, getNewArrivals } from "@/lib/products";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";

// Home (§6): long-form, 10 sections top to bottom —
//  1 Hero · 2 New Arrivals · 3 Featured Categories · 4 Brand Story ·
//  5 Craftsmanship · 6 Trending Now · 7 Reviews · 8 Editorial gallery ·
//  9 Value props · 10 Newsletter.
// Server component; the hero, Reveal wrappers, rail, reviews embed, and
// newsletter are the client islands. Performance rule (§6, binding): every
// image below the hero lazy-loads via next/image (no `priority` below the fold),
// and every reveal is IntersectionObserver-gated via the Reveal primitives —
// so off-screen sections cost nothing until approached. All imagery carries alt
// text (§10).

// Photographic category tiles (§6 / §13 item 4 — photographic, never emoji).
// Each maps to a representative product image and deep-links into that
// category's dedicated landing page (§6.1), not a filtered shop view.
const CATEGORY_TILES: { name: string; slug: string; imageId: string }[] = [
  { name: "Outerwear", slug: "outerwear", imageId: "pr14-a" },
  { name: "Tailoring", slug: "tailoring", imageId: "pr3-a" },
  { name: "Dresses", slug: "dresses", imageId: "pr2-a" },
  { name: "Knitwear", slug: "knitwear", imageId: "pr4-a" },
  { name: "Accessories", slug: "accessories", imageId: "pr10-a" },
];

// Value-prop row (§6), feedback routed through copy + oxblood accents, no
// extra system colors (§1).
const VALUE_PROPS: { title: string; body: string }[] = [
  {
    title: "Free Worldwide Shipping",
    body: "Complimentary delivery on every order, wherever you are.",
  },
  {
    title: "Authenticity Guarantee",
    body: "Every piece made to our specification, from named materials.",
  },
  {
    title: "Complimentary Alterations",
    body: "Tailored to fit — adjustments included with each garment.",
  },
  {
    title: "Secure Checkout",
    body: "Encrypted payment, handled directly by Stripe.",
  },
];

// Editorial masonry gallery (§6) — mixed-height stock imagery, decorative.
const GALLERY: { imageId: string; tall?: boolean }[] = [
  { imageId: "pr7-a", tall: true },
  { imageId: "pr2-b" },
  { imageId: "pr11-a" },
  { imageId: "pr12-a", tall: true },
  { imageId: "pr9-a" },
  { imageId: "pr5-a" },
];

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();

  return (
    <main>
      {/* ── 1 · Hero ─────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── 2 · New Arrivals — horizontal-scroll rail ────────────────── */}
      <NewArrivalsRail products={newArrivals} />

      {/* ── 3 · Featured Categories — photographic tiles ─────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
                The Collection
              </p>
              <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
                Shop by category
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden shrink-0 font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none sm:block"
            >
              View all →
            </Link>
          </div>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORY_TILES.map((tile) => (
            <RevealItem key={tile.name}>
              <Link
                href={`/shop/${tile.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden bg-noir-surface"
              >
                <Image
                  src={imageSrc(tile.imageId)}
                  alt={`${tile.name} category`}
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 font-display text-lg text-bone">
                  {tile.name}
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ── 4 · Brand Story — two-image collage + editorial claim ─────── */}
      <section className="border-y border-pewter/10 bg-noir-surface/30">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 md:py-32">
          <Reveal className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-noir">
                <Image
                  src={imageSrc("pr1-a")}
                  alt="Wool-cashmere overcoat, detail"
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden bg-noir">
                <Image
                  src={imageSrc("pr3-b")}
                  alt="Tailored wool blazer, detail"
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 md:order-2">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
              Our philosophy
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-bone text-balance md:text-4xl">
              Fewer things, made properly.
            </h2>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-taupe">
              AVELINE begins with the cloth. We source wool, cashmere, and silk
              from mills that have spent generations perfecting a single craft,
              then cut them into shapes meant to outlast the season. No trend
              cycles, no shortcuts — only garments considered enough to keep.
            </p>
            <ButtonLink href="/about" variant="secondary" className="mt-8">
              Read our story
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* ── 5 · Craftsmanship spotlight — full-bleed, process-focused ─── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          <Image
            src={imageSrc("pr14-b")}
            alt=""
            fill
            unoptimized={IMAGE_UNOPTIMIZED}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/80 to-noir/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
          <Reveal className="max-w-xl">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
              The making
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-bone text-balance md:text-5xl">
              A finish you feel before you see.
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed text-taupe">
              Canvassed chests that hold their shape. Hand-rolled hems that fall
              true. Double-faced cashmere cut to need no lining at all. The
              construction most brands hide is the part we spend the longest on —
              because it is the part that decides whether a garment lasts a
              season or a decade.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── 6 · Trending Now — social proof, leading into reviews ─────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
                Most wanted
              </p>
              <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
                Trending now
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden shrink-0 font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none sm:block"
            >
              View all →
            </Link>
          </div>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {featured.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14 text-center sm:hidden">
          <ButtonLink href="/shop">View all pieces</ButtonLink>
        </Reveal>
      </section>

      {/* ── 7 · Reviews — condensed embed, opens the sitewide modal ───── */}
      <div className="border-y border-pewter/10 bg-noir-surface/30">
        <ReviewsSection />
      </div>

      {/* ── 8 · Editorial gallery — masonry ──────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
            Editorial
          </p>
          <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
            The AVELINE look
          </h2>
        </Reveal>

        <RevealGroup className="mt-10 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {GALLERY.map((item, i) => (
            <RevealItem key={item.imageId} className="break-inside-avoid">
              <div
                className={`relative overflow-hidden bg-noir-surface ${
                  item.tall ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <Image
                  src={imageSrc(item.imageId)}
                  alt={`AVELINE editorial imagery ${i + 1}`}
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ── 9 · Value props ──────────────────────────────────────────── */}
      <section className="border-y border-pewter/10 bg-noir-surface/30">
        <RevealGroup className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-6 py-16 md:grid-cols-4 md:px-10">
          {VALUE_PROPS.map((prop) => (
            <RevealItem key={prop.title}>
              <h3 className="font-body text-sm uppercase tracking-[0.15em] text-bone">
                {prop.title}
              </h3>
              <p className="mt-2 font-body text-xs leading-relaxed text-taupe">
                {prop.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ── 10 · Newsletter banner — full-width ──────────────────────── */}
      <NewsletterBanner />
    </main>
  );
}

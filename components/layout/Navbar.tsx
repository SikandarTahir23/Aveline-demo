"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useWishlistStore } from "@/lib/store/useWishlistStore";
import { useHydrated } from "@/lib/useHydrated";
import { categoryContent } from "@/lib/categories";
import { genderContent } from "@/lib/genders";
import { CartIcon } from "@/components/cart/CartIcon";
import { AccountMenu } from "@/components/layout/AccountMenu";

// Sticky top nav. Transparent-over-hero → solid noir + 1px pewter bottom border,
// crossfaded (not a hard cut) once scrolled past the hero (§8 [CSS]). Pages
// without a full-bleed hero (Shop, PDP, Cart, Wishlist, About, FAQs, Policies)
// render solid from the first frame — there's no transparent hero to fade from.
// Cart + wishlist counts are live (§5), hydration-guarded to avoid SSR mismatch.
//
// Phase 8 (§6.5): primary nav is Men · Women · Unisex · Contact; "Shop All" stays
// reachable via the footer + the mobile menu. Right side adds AccountMenu.
const LINKS = [
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
  { href: "/unisex", label: "Unisex" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Routes with a full-bleed hero the nav overlays: Home, the category landing
// pages (§6.1), and the gender landing pages (§6.5). NOT /shop (catalog) or
// /shop/product/* (PDP).
const CATEGORY_SLUGS = categoryContent.map((c) => c.slug);
const GENDER_PATHS = genderContent.map((g) => `/${g.slug}`);

function isHeroRoute(pathname: string): boolean {
  if (pathname === "/") return true;
  if (GENDER_PATHS.includes(pathname)) return true;
  const parts = pathname.split("/").filter(Boolean); // ["shop", "outerwear"]
  return parts.length === 2 && parts[0] === "shop" && CATEGORY_SLUGS.includes(parts[1]);
}

// Wishlist heart glyph, shared by the desktop action and the mobile menu.
function HeartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
    >
      <path
        d="M12 20s-7-4.35-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const hydrated = useHydrated();
  const pathname = usePathname();
  const overHero = isHeroRoute(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  // On hero routes, go solid once scrolled roughly past the hero. A passive,
  // rAF-throttled listener reads scrollY and only flips a boolean at the
  // threshold — no per-frame animation work (§8). Non-hero routes are always
  // solid, so the listener is skipped entirely.
  useEffect(() => {
    if (!overHero) {
      setScrolled(false);
      return;
    }
    let ticking = false;
    const threshold = () => window.innerHeight * 0.7;
    const update = () => {
      setScrolled(window.scrollY > threshold());
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [overHero, pathname]);

  // Close the mobile menu on route change, and lock body scroll while it's open.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  // Solid whenever off a hero route, once scrolled past the hero, or while the
  // mobile menu overlay is open (the transparent overlay needs a solid bar).
  const solid = !overHero || scrolled || menuOpen;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-500 ease-out motion-reduce:transition-none ${
        solid
          ? "border-pewter/10 bg-noir/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* Left: mobile menu toggle + wordmark */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-m-2 p-2 text-bone transition-colors hover:text-oxblood-bright motion-reduce:transition-none md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>

          <Link
            href="/"
            className="font-display text-xl font-semibold tracking-[0.25em] text-bone transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
          >
            AVELINE
          </Link>
        </div>

        {/* Center nav links (desktop) */}
        <div className="hidden gap-7 lg:gap-9 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors duration-300 hover:text-bone motion-reduce:transition-none"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Actions: account (desktop) + wishlist + cart */}
        <div className="flex items-center gap-5">
          <div className="hidden md:block">
            <AccountMenu />
          </div>
          <Link
            href="/wishlist"
            aria-label={`Wishlist${hydrated && wishlistCount > 0 ? `, ${wishlistCount} saved` : ""}`}
            className="relative -m-2 p-2 text-bone transition-colors duration-300 hover:text-oxblood-bright motion-reduce:transition-none"
          >
            <HeartIcon />
            {hydrated && wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-oxblood px-1 font-body text-[0.6rem] font-medium leading-none text-bone">
                {wishlistCount}
              </span>
            )}
          </Link>
          <CartIcon />
        </div>
      </nav>

      {/* Mobile menu — slide-down panel (§6.5, built inline; no separate mobile-nav
          component existed before Phase 8). Lists the primary nav + Shop All, plus
          the account entry point. Wishlist/cart already live in the top bar. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
            className="overflow-hidden border-t border-pewter/10 bg-noir/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="py-3 font-body text-sm uppercase tracking-[0.18em] text-bone transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-pewter/10 pt-3">
                <AccountMenu />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

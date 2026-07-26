# AVELINE

**Considered design. Uncompromising craft.**

A dark, editorial luxury-fashion storefront built to exercise real e-commerce
engineering end to end — state management, a multi-step checkout with live Stripe
test-mode payments, account authentication, and a sitewide motion system — in a
restrained "Noir & Oxblood" design language.

## Tech stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for the design system and layout
- **Zustand** (with `persist`) for cart, wishlist, and auth state
- **Motion** (`motion/react`) for orchestrated animation, reduced-motion aware
- **Stripe** (`@stripe/react-stripe-js`) in test mode for the payment step

## What's built

**Storefront & catalog**
- Long-form editorial home page with a staged hero cascade and a new-arrivals rail
- Shop page with composable category filtering, sort, and animated grid reflow
- Category landing pages at `/shop/[category]`
- Gender landing pages at `/men`, `/women`, `/unisex` — top-level routes that reuse
  the same hero + catalog, with gender and category as independent, composable filters
- Product cards with a CSS hover image-swap and a `gender · category` label
- Product detail pages at `/shop/product/[slug]` with a gallery and size selector

**Cart, wishlist & checkout**
- Persisted cart (slide-in drawer + full cart page) and wishlist, with designed empty states
- Four-step checkout — Shipping → Delivery → Payment → Review — orchestrated by a
  shared stepper with directional slide transitions
- **Real Stripe Elements** in test mode (card `4242 4242 4242 4242` validates), a
  designed order-confirmation screen, and cart-clear on confirmed success only

**Accounts & gating** *(simulated — no backend)*
- Working sign-up / sign-in UX at `/login` and `/signup`: floating-label fields,
  inline validation, a password-strength meter, and session persistence
- Any syntactically valid email/password signs a user in — there is no real
  credential store, and this is disclosed permanently on both forms
- Checkout is gated behind `RequireAuth`; the cart's "Proceed to Checkout" also
  checks auth directly and routes to `/login?redirect=/checkout`, landing the user
  back on checkout after they sign in
- Account menu in the navbar with a Sign Out flow

**Reviews, content & chrome**
- Reviews system with a modal, a rating breakdown, and an aggregate computed from
  real data (never a hardcoded number), plus a non-persisting "Write a Review" form
- Contact page at `/contact` reusing the checkout field + submit patterns
- FAQ accordion, policy pages, expanded footer, and an About page
- Sticky navbar with a transparent-over-hero → solid crossfade and an inline mobile menu

**Cross-cutting**
- A sitewide animation system with a hard duration budget, reveal-on-scroll, and
  full `prefers-reduced-motion` support on every animated element
- Accessibility baseline: associated labels, `aria-invalid` / live error messages,
  semantic landmarks, visible focus rings, and alt text on all imagery
- SSR-safe hydration guards so persisted state never causes mismatch or false redirects

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To enable the payment step, copy the env template and add your own Stripe test key:

```bash
cp .env.local.example .env.local
# then set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Notes

- Product imagery is placeholder artwork; products, pricing, and brand story are illustrative.
- Checkout runs in Stripe **test mode** — no real transactions are processed.
- Accounts are simulated and are not stored on a real server.

## Possible next steps

Directions this could grow in, none of which the current build depends on:

- **Real backend & auth** — a database + a proper auth provider (sessions/JWT,
  hashed credentials, email verification) replacing the simulated store
- **Live orders** — persist orders server-side, an order-history / account dashboard,
  and Stripe webhooks to confirm payments out of band
- **Search & discovery** — full-text product search, faceted filtering (size, color,
  price range, material), and a recently-viewed rail
- **Inventory & variants** — per-size stock, low-stock and sold-out states wired to
  real availability, back-in-stock notifications
- **Internationalization** — multi-currency pricing, locale-aware formatting, and an
  RTL-ready layout for Arabic given the UAE market
- **Content management** — move product, category, and editorial copy into a CMS so
  the catalog is editable without code changes
- **Reviews with persistence** — store submitted reviews, add moderation, verified-buyer
  badges tied to real orders, and photo uploads
- **Performance & quality** — image CDN/optimization, automated Lighthouse and
  accessibility checks in CI, and unit/E2E test coverage for the cart and checkout flows
- **Analytics** — funnel and conversion tracking across the catalog → cart → checkout path
```

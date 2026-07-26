import Link from "next/link";
import { FooterNewsletter } from "./FooterNewsletter";

// Expanded footer (§6.3), three zones: contact block, link columns, newsletter —
// above the mandatory §9 disclosure, which must appear on every page. The
// disclosure text is verbatim from §9 and MUST NOT be edited.

// Services + Company link groupings (§6.3, zone 2).
const SERVICES_LINKS = [
  { href: "/policies/returns", label: "Return & Exchange Policy" },
  { href: "/faqs", label: "FAQs" },
  { href: "/policies/privacy", label: "Privacy Policy" },
  { href: "/policies/terms", label: "Terms & Conditions" },
  { href: "/policies/payment-options", label: "Payment Options" },
];

const COMPANY_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/about", label: "About" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

// Instagram / Pinterest / TikTok only — the three that matter for a fashion
// brand's audience (§6.3); Twitter/X and Facebook deliberately skipped.
const SOCIALS: { label: string; href: string; path: string }[] = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.2 8.8 2.2 12 2.2Zm0 3.05A6.75 6.75 0 1 0 18.75 12 6.75 6.75 0 0 0 12 5.25Zm0 11.13A4.38 4.38 0 1 1 16.38 12 4.38 4.38 0 0 1 12 16.38Zm6.99-11.4a1.58 1.58 0 1 1-1.58-1.57 1.58 1.58 0 0 1 1.58 1.57Z",
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    path: "M12 2.2a9.8 9.8 0 0 0-3.57 18.92c-.05-.8-.1-2.03.02-2.9.11-.79.72-5.02.72-5.02s-.18-.37-.18-.92c0-.86.5-1.5 1.12-1.5.53 0 .78.4.78.87 0 .53-.34 1.32-.51 2.06-.15.61.31 1.12.91 1.12 1.1 0 1.94-1.16 1.94-2.83 0-1.48-1.06-2.51-2.58-2.51a2.67 2.67 0 0 0-2.79 2.68c0 .53.2 1.1.46 1.41.05.06.06.12.04.18l-.17.71c-.03.11-.09.14-.21.08-1.16-.54-1.88-2.23-1.88-3.59 0-2.92 2.12-5.6 6.12-5.6 3.21 0 5.71 2.29 5.71 5.35 0 3.19-2.01 5.76-4.8 5.76-.94 0-1.82-.49-2.12-1.06l-.58 2.2c-.21.8-.77 1.81-1.15 2.42A9.8 9.8 0 1 0 12 2.2Z",
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    path: "M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.02v12.05a2.4 2.4 0 0 1-2.4 2.32 2.4 2.4 0 0 1-.4-4.77V9.5a5.42 5.42 0 1 0 5.82 5.4V9.01a7.3 7.3 0 0 0 4.06 1.24V7.23a4.28 4.28 0 0 1-3-1.41Z",
  },
];

export function Footer() {
  return (
    <footer className="mt-32 border-t border-pewter/10 bg-noir-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        {/* Zones 1–3 */}
        <div className="grid gap-12 md:grid-cols-4">
          {/* Zone 1 · Contact block */}
          <div className="md:col-span-1">
            <p className="font-display text-lg tracking-[0.25em] text-bone">
              AVELINE
            </p>
            <address className="mt-5 not-italic font-body text-xs leading-relaxed text-taupe">
              Design Studio, Al Quoz Creative Zone
              <br />
              Dubai, UAE
            </address>
            <a
              href="mailto:support@aveline.example"
              className="mt-3 inline-block font-body text-xs text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
            >
              support@aveline.example
            </a>
            <ul className="mt-5 flex gap-4">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-block text-taupe transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Zone 2 · Link columns */}
          <nav className="md:col-span-1" aria-label="Services">
            <h2 className="font-body text-[0.7rem] uppercase tracking-[0.2em] text-bone">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-body text-xs text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-1" aria-label="Company">
            <h2 className="font-body text-[0.7rem] uppercase tracking-[0.2em] text-bone">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-body text-xs text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Zone 3 · Newsletter */}
          <div className="md:col-span-1">
            <FooterNewsletter />
          </div>
        </div>

        {/* Mandatory §9 disclosure — verbatim, every page. MUST NOT be edited. */}
        <div className="mt-14 border-t border-pewter/10 pt-8">
          <p className="max-w-2xl font-body text-xs leading-relaxed text-taupe">
            AVELINE is a portfolio showcase highlighting e-commerce design and
            engineering craft. Products, pricing, and brand story are
            illustrative, and checkout runs in secure test mode — no real
            transactions are processed.
          </p>
          <p className="mt-6 font-body text-[0.7rem] uppercase tracking-[0.2em] text-taupe">
            © 2026 AVELINE · Product imagery is placeholder artwork
          </p>
        </div>
      </div>
    </footer>
  );
}

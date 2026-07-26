import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact — AVELINE",
  description:
    "Reach the AVELINE studio — questions on orders, sizing, or the collection.",
};

// Contact page (§6.6). Intro line + the studio address/email mirrored from the
// footer, alongside the contact form. No full-bleed hero, so the nav renders
// solid from the first frame.
export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-32">
      <header className="mb-14 max-w-2xl">
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          Contact
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-5xl">
          Get in touch
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-taupe">
          Questions about an order, sizing, or a piece in the collection? Send us
          a note and the studio will get back to you.
        </p>
      </header>

      <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
        {/* Studio details — mirrored from the footer contact block (§6.6). */}
        <aside className="font-body">
          <h2 className="text-[0.7rem] uppercase tracking-[0.2em] text-bone">
            The Studio
          </h2>
          <address className="mt-5 not-italic text-sm leading-relaxed text-taupe">
            Design Studio, Al Quoz Creative Zone
            <br />
            Dubai, UAE
          </address>
          <a
            href="mailto:support@aveline.example"
            className="mt-4 inline-block text-sm text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
          >
            support@aveline.example
          </a>
          <p className="mt-8 text-xs leading-relaxed text-taupe/80">
            Studio hours: Sunday–Thursday, 10:00–18:00 GST.
          </p>
        </aside>

        <ContactForm />
      </div>
    </main>
  );
}

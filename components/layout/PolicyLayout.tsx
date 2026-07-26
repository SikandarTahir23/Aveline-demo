import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

// Shared shell for the policy pages (§6.2). Standard site typography, no special
// components. A titled section list keeps all four pages visually consistent.
// Reveal wrappers bring these content pages into the sitewide §8 scope.
export function PolicyLayout({
  eyebrow = "Policies",
  title,
  intro,
  sections,
  footnote,
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  sections: { heading: string; body: ReactNode }[];
  footnote?: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 md:px-10 md:py-32">
      <Reveal className="mb-14 max-w-2xl">
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          {eyebrow}
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-5xl">
          {title}
        </h1>
        <p className="mt-6 font-body text-sm leading-relaxed text-taupe">{intro}</p>
      </Reveal>

      <div className="space-y-10">
        {sections.map((section) => (
          <Reveal key={section.heading} as="section">
            <h2 className="mb-3 font-body text-sm uppercase tracking-[0.15em] text-bone">
              {section.heading}
            </h2>
            <div className="max-w-2xl space-y-3 font-body text-sm leading-relaxed text-taupe">
              {section.body}
            </div>
          </Reveal>
        ))}
      </div>

      {footnote && (
        <Reveal className="mt-14 border-t border-pewter/15 pt-6">
          <div className="max-w-2xl font-body text-xs leading-relaxed text-taupe">
            {footnote}
          </div>
        </Reveal>
      )}
    </main>
  );
}

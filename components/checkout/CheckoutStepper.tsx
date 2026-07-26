// Animated progress bar + step indicator (§7, §8). Presentational — the current
// step is owned by CheckoutFlow. The fill is a single-property width transition
// (§8 [CSS], not a jump cut); reduced-motion drops the transition via the
// motion-reduce: variant. Completed/current steps read in bone, upcoming in taupe.
import type { CheckoutState } from "@/types";

const STEPS: { n: 1 | 2 | 3 | 4; label: string }[] = [
  { n: 1, label: "Shipping" },
  { n: 2, label: "Delivery" },
  { n: 3, label: "Payment" },
  { n: 4, label: "Review" },
];

export function CheckoutStepper({ step }: { step: CheckoutState["step"] }) {
  // Fill spans the centres of the first and last dots: 0% at step 1, 100% at
  // step 4. (step - 1) / (4 - 1) gives the fraction between them.
  const fillPct = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <nav aria-label="Checkout progress" className="mb-12 md:mb-16">
      <ol className="relative flex justify-between">
        {/* Track + fill sit behind the dots, aligned to the dot centres. */}
        <div
          className="absolute left-0 right-0 top-[11px] mx-[11px] h-px bg-pewter/20"
          aria-hidden
        >
          <div
            className="h-px bg-oxblood transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${fillPct}%` }}
          />
        </div>

        {STEPS.map(({ n, label }) => {
          const done = n < step;
          const current = n === step;
          return (
            <li
              key={n}
              className="relative z-10 flex flex-col items-center gap-2"
              aria-current={current ? "step" : undefined}
            >
              <span
                className={`flex h-[22px] w-[22px] items-center justify-center rounded-full border font-body text-[0.7rem] transition-colors duration-300 motion-reduce:transition-none ${
                  done
                    ? "border-oxblood bg-oxblood text-bone"
                    : current
                      ? "border-oxblood-bright bg-noir text-oxblood-bright"
                      : "border-pewter/30 bg-noir text-taupe"
                }`}
              >
                {done ? (
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    aria-hidden
                  >
                    <path
                      d="M4 12.5 9.5 18 20 6.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  n
                )}
              </span>
              <span
                className={`font-body text-[0.65rem] uppercase tracking-[0.15em] transition-colors duration-300 motion-reduce:transition-none md:text-[0.7rem] ${
                  done || current ? "text-bone" : "text-taupe"
                }`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

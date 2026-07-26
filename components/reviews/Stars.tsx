import type { ReactNode } from "react";

// Shared five-star row. Filled stars use oxblood-bright (small colored marks on
// dark → the bright variant per §1.1); empty stars fall back to a dim pewter.
// `value` may be fractional (e.g. the 4.6 aggregate) — renders a partial last
// star via a clipped overlay.
export function Stars({
  value,
  size = 16,
  className = "",
  label,
}: {
  value: number;
  size?: number;
  className?: string;
  label?: string;
}) {
  const stars: ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    const fill = Math.max(0, Math.min(1, value - i)); // 0..1 for this star
    stars.push(
      <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
        <Star size={size} className="text-pewter/35" />
        {fill > 0 && (
          <span
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${fill * 100}%` }}
          >
            <Star size={size} className="text-oxblood-bright" />
          </span>
        )}
      </span>,
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className}`}
      role="img"
      aria-label={label ?? `${value} out of 5 stars`}
    >
      {stars}
    </span>
  );
}

function Star({ size, className }: { size: number; className: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94L12 2.5z" />
    </svg>
  );
}

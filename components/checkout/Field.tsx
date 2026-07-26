"use client";

import { useId } from "react";

// Shared checkout field (§7, §10). Floating label that lifts on focus or when
// filled (§8 [CSS] — border + label are single-property transitions), a
// programmatically associated <label>, and aria-invalid + an aria-live error
// message for the highest-stakes a11y surface on the site (§10). Error text uses
// oxblood-bright (never oxblood DEFAULT) as small text on dark (§1.1).

type BaseProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  autoComplete?: string;
};

// Wraps the shared label/border/error chrome around either an <input> or <select>.
function FieldShell({
  label,
  error,
  filled,
  controlId,
  errorId,
  children,
}: {
  label: string;
  error?: string;
  filled: boolean;
  controlId: string;
  errorId: string;
  children: (ids: { id: string; describedBy?: string }) => React.ReactNode;
}) {
  return (
    <div>
      <div className="group relative">
        {children({ id: controlId, describedBy: error ? errorId : undefined })}
        <label
          htmlFor={controlId}
          className={`pointer-events-none absolute left-0 font-body uppercase tracking-[0.12em] transition-all duration-200 ease-out motion-reduce:transition-none ${
            filled
              ? "top-0 text-[0.6rem] text-taupe"
              : "top-7 text-xs text-taupe/70 group-focus-within:top-0 group-focus-within:text-[0.6rem] group-focus-within:text-oxblood-bright"
          }`}
        >
          {label}
        </label>
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 font-body text-[0.7rem] text-oxblood-bright"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const CONTROL_BASE =
  "peer w-full border-b bg-transparent pb-2 pt-7 font-body text-sm text-bone outline-none transition-colors duration-200 motion-reduce:transition-none";

export function TextField({
  label,
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
  type = "text",
  inputMode,
}: BaseProps & {
  type?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
}) {
  const controlId = useId();
  const errorId = `${controlId}-error`;

  return (
    <FieldShell
      label={label}
      error={error}
      filled={value.trim().length > 0}
      controlId={controlId}
      errorId={errorId}
    >
      {({ id, describedBy }) => (
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${CONTROL_BASE} ${
            error
              ? "border-oxblood-bright"
              : "border-pewter/25 focus:border-bone"
          }`}
        />
      )}
    </FieldShell>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  onBlur,
  error,
  options,
}: BaseProps & { options: readonly string[] }) {
  const controlId = useId();
  const errorId = `${controlId}-error`;

  return (
    <FieldShell
      label={label}
      error={error}
      filled={value.length > 0}
      controlId={controlId}
      errorId={errorId}
    >
      {({ id, describedBy }) => (
        <>
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`${CONTROL_BASE} appearance-none ${
              value ? "text-bone" : "text-transparent"
            } ${error ? "border-oxblood-bright" : "border-pewter/25 focus:border-bone"}`}
          >
            <option value="" disabled hidden />
            {options.map((opt) => (
              <option
                key={opt}
                value={opt}
                className="bg-noir-surface text-bone"
              >
                {opt}
              </option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute bottom-3 right-0 text-taupe"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path
              d="M6 9l6 6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}
    </FieldShell>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/useAuthStore";
import {
  validateLogin,
  validateSignup,
  passwordStrength,
  type PasswordStrength,
} from "@/lib/auth";
import { TextField } from "@/components/checkout/Field";
import { SubmitButton, type SubmitState } from "@/components/ui/SubmitButton";

// Shared shell for /login and /signup (§6.7). Controlled inputs, no <form> tag,
// onBlur validation, floating-label fields — the same pattern as checkout's
// ShippingStep. Submit reuses the dot-pulse → checkmark SubmitButton. On success
// it signs the user in via useAuthStore and routes to `redirect` (default "/").
//
// SIMULATED AUTH: any syntactically valid email/password signs the user in —
// there is nothing real to check against. Disclosed permanently below the form.

type Mode = "login" | "signup";

const DISCLOSURE =
  "Accounts on this site are simulated for demonstration purposes and are not stored on a real server.";

const STRENGTH_META: Record<
  PasswordStrength,
  { label: string; bars: number; className: string }
> = {
  weak: { label: "Weak", bars: 1, className: "bg-oxblood-bright" },
  fair: { label: "Fair", bars: 2, className: "bg-taupe" },
  strong: { label: "Strong", bars: 3, className: "bg-bone" },
};

export function AuthForm({
  mode,
  redirect = "/",
}: {
  mode: Mode;
  redirect?: string;
}) {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const signup = useAuthStore((s) => s.signup);

  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<SubmitState>("idle");

  const runValidation = () =>
    isSignup
      ? validateSignup({ name, email, password })
      : validateLogin({ email, password });

  const validateField = (key: string) => {
    setTouched((t) => ({ ...t, [key]: true }));
    const all = runValidation();
    setErrors((e) => ({ ...e, [key]: all[key as keyof typeof all] }));
  };

  const clearError = (key: string) => {
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // After the success confirmation shows, sign in + route to the redirect.
  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => {
      if (isSignup) {
        signup(name, email);
      } else {
        login(email);
      }
      router.replace(redirect || "/");
    }, 650);
    return () => clearTimeout(t);
  }, [state, isSignup, signup, login, name, email, redirect, router]);

  const handleSubmit = () => {
    if (state !== "idle") return;
    const all = runValidation();
    setErrors(all);
    setTouched(
      isSignup
        ? { name: true, email: true, password: true }
        : { email: true, password: true },
    );
    if (Object.values(all).some(Boolean)) return;
    setState("submitting");
    // Brief simulated round-trip, then the checkmark confirmation.
    setTimeout(() => setState("done"), 700);
  };

  const strength = password ? passwordStrength(password) : null;

  return (
    <div>
      <div className="space-y-8">
        {isSignup && (
          <TextField
            label="Full name"
            value={name}
            onChange={(v) => {
              setName(v);
              clearError("name");
            }}
            onBlur={() => validateField("name")}
            error={touched.name ? errors.name : undefined}
            autoComplete="name"
          />
        )}

        <TextField
          label="Email"
          type="email"
          inputMode="email"
          value={email}
          onChange={(v) => {
            setEmail(v);
            clearError("email");
          }}
          onBlur={() => validateField("email")}
          error={touched.email ? errors.email : undefined}
          autoComplete="email"
        />

        <div>
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(v) => {
              setPassword(v);
              clearError("password");
            }}
            onBlur={() => validateField("password")}
            error={touched.password ? errors.password : undefined}
            autoComplete={isSignup ? "new-password" : "current-password"}
          />

          {/* Password-strength indicator — signup only (§6.7). */}
          {isSignup && strength && (
            <div className="mt-3 flex items-center gap-3">
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`h-0.5 flex-1 transition-colors duration-300 motion-reduce:transition-none ${
                      i < STRENGTH_META[strength].bars
                        ? STRENGTH_META[strength].className
                        : "bg-pewter/20"
                    }`}
                  />
                ))}
              </div>
              <span className="font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
                {STRENGTH_META[strength].label}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10">
        <SubmitButton
          state={state}
          idleLabel={isSignup ? "Create account" : "Sign in"}
          doneLabel={isSignup ? "Welcome" : "Signed in"}
          onClick={handleSubmit}
        />
      </div>

      {/* Cross-link to the other mode. */}
      <p className="mt-6 text-center font-body text-xs text-taupe">
        {isSignup ? "Already have an account? " : "New to AVELINE? "}
        <Link
          href={
            isSignup
              ? `/login${redirect !== "/" ? `?redirect=${encodeURIComponent(redirect)}` : ""}`
              : `/signup${redirect !== "/" ? `?redirect=${encodeURIComponent(redirect)}` : ""}`
          }
          className="text-oxblood-bright underline-offset-4 hover:underline"
        >
          {isSignup ? "Sign in" : "Create one"}
        </Link>
      </p>

      {/* Permanent, non-dismissible disclosure (§6.7, §9) — under the form, no
          scroll needed to see it. Not a footer line, not a banner. */}
      <p className="mt-8 border-t border-pewter/15 pt-6 font-body text-[0.7rem] leading-relaxed text-taupe">
        {DISCLOSURE}
      </p>
    </div>
  );
}

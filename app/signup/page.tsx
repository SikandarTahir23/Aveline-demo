import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create Account — AVELINE",
  description: "Create an AVELINE account.",
};

// Signup (§6.7). Reads a `redirect` query param so a user who started at
// checkout and chose to create an account lands back there after signing up.
export default function SignupPage({
  searchParams,
}: {
  searchParams?: { redirect?: string };
}) {
  const redirect = searchParams?.redirect ?? "/";

  return (
    <main className="mx-auto flex max-w-md flex-col px-6 py-24 md:py-32">
      <header className="mb-12">
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          Account
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-5xl">
          Create account
        </h1>
        <p className="mt-4 font-body text-sm leading-relaxed text-taupe">
          Join AVELINE for a faster checkout and a saved wardrobe.
        </p>
      </header>

      <AuthForm mode="signup" redirect={redirect} />
    </main>
  );
}

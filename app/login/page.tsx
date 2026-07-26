import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign In — AVELINE",
  description: "Sign in to your AVELINE account.",
};

// Login (§6.7). No hero → nav is solid from the first frame (§8). Reads a
// `redirect` query param so the checkout gate can send users straight back.
export default function LoginPage({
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
          Sign in
        </h1>
        <p className="mt-4 font-body text-sm leading-relaxed text-taupe">
          Welcome back. Enter your details to continue.
        </p>
      </header>

      <AuthForm mode="login" redirect={redirect} />
    </main>
  );
}

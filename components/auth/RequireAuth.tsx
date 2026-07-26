"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useHydrated } from "@/lib/useHydrated";

// Checkout auth gate (§6.7). Wraps the checkout flow: if the (persisted) auth
// store says the user isn't signed in, redirect to /login?redirect=<here> BEFORE
// any checkout content paints — never after a flash. The redirect decision waits
// for hydration (useHydrated), because the persisted store reads empty on the
// server / first client render and would otherwise bounce a signed-in user.
export function RequireAuth({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hydrated = useHydrated();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [hydrated, isAuthenticated, router, pathname]);

  // Render nothing until we know the user is authenticated — holds layout the
  // same way CheckoutFlow's own hydration guard does, so there's no flash.
  if (!hydrated || !isAuthenticated) {
    return <div className="min-h-[60vh]" aria-hidden />;
  }

  return <>{children}</>;
}

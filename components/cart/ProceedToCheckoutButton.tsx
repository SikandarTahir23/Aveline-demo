"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useHydrated } from "@/lib/useHydrated";
import { Button } from "@/components/ui/Button";

// "Proceed to Checkout" with a direct auth check (§6.7). Signed in → /checkout;
// signed out → /login?redirect=/checkout immediately, rather than relying only on
// the destination-page RequireAuth guard. Uses the auth-store state directly and
// waits for hydration so a signed-in user is never sent to login by mistake.
export function ProceedToCheckoutButton({
  className = "",
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hydrated = useHydrated();
  const router = useRouter();

  const handleClick = () => {
    onNavigate?.();
    const target =
      hydrated && isAuthenticated
        ? "/checkout"
        : "/login?redirect=/checkout";
    router.push(target);
  };

  return (
    <Button onClick={handleClick} className={className}>
      Proceed to Checkout
    </Button>
  );
}

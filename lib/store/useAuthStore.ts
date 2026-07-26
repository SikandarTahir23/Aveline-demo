import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

// Simulated auth store (§6.7). Same persisted-Zustand pattern as the cart and
// wishlist stores (§5), key `aveline-auth`. There is NO real backend or database:
// `login` accepts any valid-looking credentials (the password is validated in the
// form layer — there is nothing here to check it against) and only records the
// resulting identity. Deliberately more honest than wiring a real auth library to
// no database (§12 item 19); disclosed permanently on both auth forms (§6.7, §9).
interface AuthStore {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, name?: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (email, name) =>
        set({
          isAuthenticated: true,
          user: { email, name: name ?? email.split("@")[0] },
        }),
      signup: (name, email) =>
        set({ isAuthenticated: true, user: { name, email } }),
      logout: () => set({ isAuthenticated: false, user: null }),
    }),
    { name: "aveline-auth" },
  ),
);

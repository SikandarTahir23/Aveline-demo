import { useEffect, useState } from "react";

// Persisted Zustand stores read localStorage only on the client, so the server
// render (and first client render) must assume the empty/default state. This
// flips true after mount so consumers can safely reveal persisted values (cart
// count, wishlist state) without a hydration mismatch.
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

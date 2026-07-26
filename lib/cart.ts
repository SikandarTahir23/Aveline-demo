import type { CartLine, DeliveryMethod } from "@/types";
import { getProductById } from "@/lib/products";

// Single source of truth for cart maths (§5/§7). The cart page, drawer, and
// checkout all derive their numbers here so they can never disagree.

export interface ResolvedLine {
  line: CartLine;
  product: NonNullable<ReturnType<typeof getProductById>>;
  lineTotalAED: number;
}

// Delivery options (§3 DeliveryMethod). Threshold: standard is free over a
// spend, express is a flat fee — the usual luxury-retail shape.
export const FREE_SHIPPING_THRESHOLD_AED = 2000;
export const DELIVERY_FEE_AED: Record<DeliveryMethod, number> = {
  Standard: 75,
  Express: 200,
};

// Resolve raw cart lines to products, dropping any orphaned ids defensively.
export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((line) => {
    const product = getProductById(line.productId);
    if (!product) return [];
    return [{ line, product, lineTotalAED: product.priceAED * line.quantity }];
  });
}

export function subtotalOf(resolved: ResolvedLine[]): number {
  return resolved.reduce((sum, r) => sum + r.lineTotalAED, 0);
}

export function itemCountOf(resolved: ResolvedLine[]): number {
  return resolved.reduce((sum, r) => sum + r.line.quantity, 0);
}

// Standard shipping is waived above the threshold; express is always charged.
export function shippingFor(
  subtotal: number,
  method: DeliveryMethod = "Standard",
): number {
  if (method === "Standard" && subtotal >= FREE_SHIPPING_THRESHOLD_AED) return 0;
  return DELIVERY_FEE_AED[method];
}

export function totalFor(
  subtotal: number,
  method: DeliveryMethod = "Standard",
): number {
  return subtotal + shippingFor(subtotal, method);
}

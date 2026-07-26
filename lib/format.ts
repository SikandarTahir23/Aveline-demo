// AED price formatting. Luxury register — no decimals, thin space grouping,
// "AED" prefix (the UAE convention for premium retail).
export function formatAED(amount: number): string {
  return `AED ${amount.toLocaleString("en-AE")}`;
}

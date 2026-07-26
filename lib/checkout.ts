import type { DeliveryMethod, ShippingDetails } from "@/types";
import { DELIVERY_FEE_AED } from "@/lib/cart";

// Checkout domain constants + validation (§7). Kept out of the components so the
// emirate list, delivery windows, and field rules have a single source of truth.

// The seven emirates — the shipping step's dropdown (§7).
export const EMIRATES = [
  "Abu Dhabi",
  "Dubai",
  "Sharjah",
  "Ajman",
  "Umm Al Quwain",
  "Ras Al Khaimah",
  "Fujairah",
] as const;

// Delivery options. Windows are ILLUSTRATIVE, not live carrier data — labelled
// "Estimated" in the UI per §7. The fee comes from lib/cart so pricing can't drift.
export interface DeliveryOption {
  method: DeliveryMethod;
  title: string;
  window: string;
  feeAED: number;
}

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    method: "Standard",
    title: "Standard",
    window: "3–5 business days",
    feeAED: DELIVERY_FEE_AED.Standard,
  },
  {
    method: "Express",
    title: "Express",
    window: "1–2 business days",
    feeAED: DELIVERY_FEE_AED.Express,
  },
];

// Shipping validation. Returns a message per invalid field, empty when valid.
// Kept deliberately light (presence + shape), not locale-perfect — this is a
// demo checkout, and over-strict phone/postal rules frustrate more than they help.
export type ShippingErrors = Partial<Record<keyof ShippingDetails, string>>;

export function validateShipping(details: ShippingDetails): ShippingErrors {
  const errors: ShippingErrors = {};

  if (!details.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!details.address.trim()) {
    errors.address = "Please enter a delivery address.";
  }
  if (!details.city.trim()) {
    errors.city = "Please enter a city or area.";
  }
  if (!details.emirate) {
    errors.emirate = "Please select an emirate.";
  }
  // Accept +, spaces, dashes and 7+ digits — enough to be a real number without
  // rejecting valid international formats.
  const digits = details.phone.replace(/[^\d]/g, "");
  if (!details.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (digits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  return errors;
}

export const EMPTY_SHIPPING: ShippingDetails = {
  fullName: "",
  address: "",
  city: "",
  emirate: "",
  phone: "",
};

// Deterministic, human-readable order reference for the confirmation screen.
// Not a real order record (§12 item 5) — just a plausible number to show.
export function makeOrderNumber(seed: number): string {
  const n = (seed % 900000) + 100000; // 6 digits, no leading zero
  return `AV-${n}`;
}

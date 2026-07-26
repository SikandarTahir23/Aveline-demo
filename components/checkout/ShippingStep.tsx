"use client";

import { useState } from "react";
import type { ShippingDetails } from "@/types";
import {
  EMIRATES,
  validateShipping,
  type ShippingErrors,
} from "@/lib/checkout";
import { TextField, SelectField } from "./Field";
import { Button } from "@/components/ui/Button";

// Step 1: shipping details (§7). Controlled inputs, no <form> tag (same pattern
// as the prior two projects), inline validation on blur. Continue re-validates
// the whole set and only advances when clean — errors announce via Field's
// aria-live region (§10).
export function ShippingStep({
  value,
  onChange,
  onContinue,
}: {
  value: ShippingDetails;
  onChange: (next: ShippingDetails) => void;
  onContinue: () => void;
}) {
  const [errors, setErrors] = useState<ShippingErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ShippingDetails, boolean>>>({});

  const setField = (key: keyof ShippingDetails, v: string) => {
    onChange({ ...value, [key]: v });
    // Clear an existing error as soon as the field is edited.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateField = (key: keyof ShippingDetails) => {
    setTouched((t) => ({ ...t, [key]: true }));
    const all = validateShipping(value);
    setErrors((e) => ({ ...e, [key]: all[key] }));
  };

  const handleContinue = () => {
    const all = validateShipping(value);
    setErrors(all);
    setTouched({
      fullName: true,
      address: true,
      city: true,
      emirate: true,
      phone: true,
    });
    if (Object.values(all).every((v) => !v)) onContinue();
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-bone">Shipping details</h2>
      <p className="mt-2 font-body text-sm text-taupe">
        Where should we send your order?
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextField
            label="Full name"
            value={value.fullName}
            onChange={(v) => setField("fullName", v)}
            onBlur={() => validateField("fullName")}
            error={touched.fullName ? errors.fullName : undefined}
            autoComplete="name"
          />
        </div>
        <div className="sm:col-span-2">
          <TextField
            label="Address"
            value={value.address}
            onChange={(v) => setField("address", v)}
            onBlur={() => validateField("address")}
            error={touched.address ? errors.address : undefined}
            autoComplete="street-address"
          />
        </div>
        <TextField
          label="City / Area"
          value={value.city}
          onChange={(v) => setField("city", v)}
          onBlur={() => validateField("city")}
          error={touched.city ? errors.city : undefined}
          autoComplete="address-level2"
        />
        <SelectField
          label="Emirate"
          value={value.emirate}
          onChange={(v) => setField("emirate", v)}
          onBlur={() => validateField("emirate")}
          error={touched.emirate ? errors.emirate : undefined}
          options={EMIRATES}
        />
        <div className="sm:col-span-2">
          <TextField
            label="Phone"
            type="tel"
            inputMode="tel"
            value={value.phone}
            onChange={(v) => setField("phone", v)}
            onBlur={() => validateField("phone")}
            error={touched.phone ? errors.phone : undefined}
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <Button onClick={handleContinue}>Continue to delivery</Button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useState } from "react";
import { isValidEmail } from "@/lib/auth";
import { TextField } from "@/components/checkout/Field";
import { SubmitButton, type SubmitState } from "@/components/ui/SubmitButton";

// Contact form (§6.6). Controlled inputs (name, email, subject, message), NO
// <form> tag, onBlur validation — the same pattern as checkout's ShippingStep.
// Submit reuses the dot-pulse → checkmark SubmitButton, identical to Add to Bag
// and Write a Review rather than inventing a second success treatment (§8).
//
// Like the review form, this DOES NOT PERSIST anywhere — there is no backend
// behind it. The interaction is what's demonstrated; disclosed plainly below.

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email.";
  else if (!isValidEmail(f.email)) e.email = "Enter a valid email address.";
  if (!f.subject.trim()) e.subject = "Please add a subject.";
  if (!f.message.trim()) e.message = "Please write a message.";
  return e;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [state, setState] = useState<SubmitState>("idle");

  const messageId = useId();
  const messageErrorId = `${messageId}-error`;

  const set = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateField = (key: keyof Fields) => {
    setTouched((t) => ({ ...t, [key]: true }));
    const all = validate({ ...fields });
    setErrors((e) => ({ ...e, [key]: all[key] }));
  };

  // After the confirmation shows, reset the form back to idle (§8, ~2.2s like
  // Write a Review). Nothing is sent anywhere — see disclosure below.
  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => {
      setState("idle");
      setFields({ name: "", email: "", subject: "", message: "" });
      setTouched({});
    }, 2200);
    return () => clearTimeout(t);
  }, [state]);

  const handleSubmit = () => {
    if (state !== "idle") return;
    const all = validate(fields);
    setErrors(all);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.values(all).some(Boolean)) return;
    setState("submitting");
    setTimeout(() => setState("done"), 700);
  };

  const messageError = touched.message ? errors.message : undefined;

  return (
    <div>
      <div className="space-y-8">
        <TextField
          label="Name"
          value={fields.name}
          onChange={(v) => set("name", v)}
          onBlur={() => validateField("name")}
          error={touched.name ? errors.name : undefined}
          autoComplete="name"
        />

        <TextField
          label="Email"
          type="email"
          inputMode="email"
          value={fields.email}
          onChange={(v) => set("email", v)}
          onBlur={() => validateField("email")}
          error={touched.email ? errors.email : undefined}
          autoComplete="email"
        />

        <TextField
          label="Subject"
          value={fields.subject}
          onChange={(v) => set("subject", v)}
          onBlur={() => validateField("subject")}
          error={touched.subject ? errors.subject : undefined}
        />

        {/* Message — mirrors the checkout TextField chrome (floating label,
            aria-invalid + aria-live error) as a textarea, since TextField is
            single-line only. */}
        <div>
          <div className="group relative">
            <textarea
              id={messageId}
              value={fields.message}
              onChange={(e) => set("message", e.target.value)}
              onBlur={() => validateField("message")}
              rows={4}
              aria-invalid={messageError ? true : undefined}
              aria-describedby={messageError ? messageErrorId : undefined}
              className={`peer w-full resize-none border-b bg-transparent pb-2 pt-7 font-body text-sm text-bone outline-none transition-colors duration-200 motion-reduce:transition-none ${
                messageError
                  ? "border-oxblood-bright"
                  : "border-pewter/25 focus:border-bone"
              }`}
            />
            <label
              htmlFor={messageId}
              className={`pointer-events-none absolute left-0 font-body uppercase tracking-[0.12em] transition-all duration-200 ease-out motion-reduce:transition-none ${
                fields.message.trim().length > 0
                  ? "top-0 text-[0.6rem] text-taupe"
                  : "top-7 text-xs text-taupe/70 group-focus-within:top-0 group-focus-within:text-[0.6rem] group-focus-within:text-oxblood-bright"
              }`}
            >
              Message
            </label>
          </div>
          {messageError && (
            <p
              id={messageErrorId}
              role="alert"
              className="mt-1.5 font-body text-[0.7rem] text-oxblood-bright"
            >
              {messageError}
            </p>
          )}
        </div>
      </div>

      <div className="mt-10">
        <SubmitButton
          state={state}
          idleLabel="Send message"
          doneLabel="Message sent"
          onClick={handleSubmit}
        />
      </div>

      {/* Non-persist disclosure (§6.6, §9) — same honesty as Write a Review. */}
      <p className="mt-8 border-t border-pewter/15 pt-6 font-body text-[0.7rem] leading-relaxed text-taupe">
        This form is part of a portfolio demonstration — messages are not stored
        or sent anywhere.
      </p>
    </div>
  );
}

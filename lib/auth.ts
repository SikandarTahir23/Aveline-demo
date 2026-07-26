// Auth form validation + password strength (§6.7). Mirrors the shape of
// lib/checkout.ts's validateShipping — a plain function returning a per-field
// error map, empty when valid. Deliberately light (format + minimum length):
// there is no real backend to check credentials against, so over-strict rules
// would only frustrate. Any valid-looking email/password signs the user in.

export interface LoginFields {
  email: string;
  password: string;
}

export interface SignupFields {
  name: string;
  email: string;
  password: string;
}

export type LoginErrors = Partial<Record<keyof LoginFields, string>>;
export type SignupErrors = Partial<Record<keyof SignupFields, string>>;

// Pragmatic email shape check — a single @ with a dotted domain. Not RFC-perfect
// (nothing here is), just enough to reject obviously invalid input.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_MIN = 8;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function validateLogin(fields: LoginFields): LoginErrors {
  const errors: LoginErrors = {};
  if (!fields.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!isValidEmail(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!fields.password) {
    errors.password = "Please enter your password.";
  } else if (fields.password.length < PASSWORD_MIN) {
    errors.password = `Password must be at least ${PASSWORD_MIN} characters.`;
  }
  return errors;
}

export function validateSignup(fields: SignupFields): SignupErrors {
  const errors: SignupErrors = {};
  if (!fields.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!fields.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!isValidEmail(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!fields.password) {
    errors.password = "Please choose a password.";
  } else if (fields.password.length < PASSWORD_MIN) {
    errors.password = `Password must be at least ${PASSWORD_MIN} characters.`;
  }
  return errors;
}

// Password-strength indicator for the signup form (§6.7). Scores length +
// character-class variety into three bands. Purely a UX cue — nothing is stored.
export type PasswordStrength = "weak" | "fair" | "strong";

export function passwordStrength(password: string): PasswordStrength {
  let score = 0;
  if (password.length >= PASSWORD_MIN) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return "weak";
  if (score <= 3) return "fair";
  return "strong";
}

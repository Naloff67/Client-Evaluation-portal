/**
 * Pure credential helpers.
 *
 * `util` is the bottom layer: framework-free functions with no Angular, no
 * injection, no state — and no imports from the layers above it. The input
 * type is declared structurally rather than imported from `data-access` so
 * this file stays dependency-free (and the layer graph stays acyclic).
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Structurally compatible with `Credentials` from `@auth/data-access`. */
export interface CredentialsInput {
  email: string;
  password: string;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

/**
 * Returns the first validation problem with a credentials pair, or `null`
 * when the pair is well-formed. Shape-checking only — it says nothing about
 * whether the credentials are *correct*.
 */
export function validateCredentials({ email, password }: CredentialsInput): string | null {
  if (!email.trim() || !password) {
    return 'Email and password are required.';
  }

  if (!isValidEmail(email)) {
    return 'Enter a valid email address.';
  }

  return null;
}

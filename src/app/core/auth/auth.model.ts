/**
 * Auth domain types.
 *
 * Kept free of any framework/provider details so the same shapes work
 * whether credentials come from a stub, a REST API, or Keycloak later.
 */

export interface Credentials {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export type AuthStatus = 'authenticated' | 'unauthenticated' | 'pending';

export interface AuthState {
  status: AuthStatus;
  user: User | null;
  error: string | null;
}

import { Injectable, computed, signal } from '@angular/core';

import { validateCredentials } from '@auth/util';

import { AuthState, Credentials, User } from './auth.model';

/**
 * Single source of truth for authentication state.
 *
 * The component talks to this service only — it never knows how login is
 * actually performed. Today `login()` is a local stub; when Keycloak is
 * introduced, swap the body of `login()`/`logout()` (and inject the
 * Keycloak client here) without changing the login component at all.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly state = signal<AuthState>({
    status: 'unauthenticated',
    user: null,
    error: null,
  });

  /** Read-only views the rest of the app binds to. */
  readonly user = computed(() => this.state().user);
  readonly status = computed(() => this.state().status);
  readonly error = computed(() => this.state().error);
  readonly isAuthenticated = computed(() => this.state().status === 'authenticated');
  readonly isPending = computed(() => this.state().status === 'pending');

  /**
   * Authenticate a user.
   *
   * TODO(keycloak): replace the stubbed delay + validation below with a call
   * to the Keycloak client (e.g. `keycloak.login()` / token exchange) and map
   * the resulting profile into a `User`.
   */
  async login({ email, password }: Credentials): Promise<boolean> {
    const problem = validateCredentials({ email, password });
    if (problem) {
      this.fail(problem);
      return false;
    }

    this.state.update(s => ({ ...s, status: 'pending', error: null }));

    // --- Stub: simulate a network round-trip. Remove once Keycloak is wired. ---
    await new Promise(resolve => setTimeout(resolve, 600));

    const user: User = {
      id: 'stub-1',
      email,
      name: email.split('@')[0],
    };

    this.state.set({ status: 'authenticated', user, error: null });
    return true;
  }

  /**
   * TODO(keycloak): call `keycloak.logout()` and clear tokens.
   */
  logout(): void {
    this.state.set({ status: 'unauthenticated', user: null, error: null });
  }

  private fail(message: string): void {
    this.state.set({ status: 'unauthenticated', user: null, error: message });
  }
}

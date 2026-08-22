import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '@auth/data-access';
import { AuthErrorBannerComponent } from '@auth/ui';

/**
 * Routed (smart) component for the login screen.
 *
 * `feature` is the only layer allowed to inject services and talk to the
 * router — it wires `data-access` state into `ui` components.
 */
@Component({
  selector: 'app-login',
  imports: [FormsModule, AuthErrorBannerComponent],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = signal('');
  password = signal('');
  showPassword = signal(false);

  /** Exposed straight from the service so the template stays declarative. */
  readonly error = this.auth.error;
  readonly isPending = this.auth.isPending;

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  async onSubmit() {
    const ok = await this.auth.login({
      email: this.email().trim(),
      password: this.password(),
    });

    if (ok) {
      this.router.navigate(['/questionnaire']);
    }
  }
}

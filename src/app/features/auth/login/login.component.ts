import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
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

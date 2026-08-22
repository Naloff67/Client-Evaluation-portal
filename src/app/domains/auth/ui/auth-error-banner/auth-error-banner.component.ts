import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Presentational error banner for the auth screens.
 *
 * `ui` components are dumb by contract: inputs in, outputs out, no injected
 * services and no knowledge of where the message came from.
 */
@Component({
  selector: 'app-auth-error-banner',
  templateUrl: './auth-error-banner.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthErrorBannerComponent {
  /** Message to display. Nothing renders when this is empty or `null`. */
  readonly message = input<string | null>(null);
}

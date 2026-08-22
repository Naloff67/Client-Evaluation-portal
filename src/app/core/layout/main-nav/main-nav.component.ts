import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Application chrome: the top navigation bar rendered by the shell.
 *
 * Lives in `core/layout` because it is app-wide furniture — it belongs to no
 * single domain, and it is instantiated exactly once.
 */
@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './main-nav.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainNavComponent {}

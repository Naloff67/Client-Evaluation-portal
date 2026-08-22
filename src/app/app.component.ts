import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MainNavComponent } from '@core/layout';

/**
 * Application shell — the composition root.
 *
 * Deliberately thin: it renders app-wide chrome and the router outlet, and
 * nothing else. All real work lives under `domains/`.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainNavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}

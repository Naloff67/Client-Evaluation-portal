import { Routes } from '@angular/router';

/**
 * Routes owned by the `auth` domain.
 *
 * The domain publishes its own route table; `app.routes.ts` only mounts it at
 * a path. Adding a screen here never touches the root router.
 */
export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    title: 'Sign in · CE Portal',
    loadComponent: () =>
      import('./feature/login/login.component').then(m => m.LoginComponent),
  },
];

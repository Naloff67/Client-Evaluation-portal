import { Routes } from '@angular/router';

/**
 * Root route table.
 *
 * This file only *mounts* domains at paths — it never lists individual
 * screens. Each domain publishes its own `*.routes.ts`, so adding a screen is
 * a change inside that domain and nowhere else.
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '',
    loadChildren: () => import('@auth/auth.routes').then(m => m.AUTH_ROUTES),
  },
  {
    path: 'home',
    loadChildren: () => import('@home/home.routes').then(m => m.HOME_ROUTES),
  },
  {
    path: 'questionnaire',
    loadChildren: () =>
      import('@questionnaire/questionnaire.routes').then(m => m.QUESTIONNAIRE_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];

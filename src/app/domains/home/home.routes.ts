import { Routes } from '@angular/router';

/**
 * Routes owned by the `home` domain (the post-login landing area).
 */
export const HOME_ROUTES: Routes = [
  {
    path: '',
    title: 'Home · CE Portal',
    loadComponent: () => import('./feature/home/home.component').then(m => m.HomeComponent),
  },
];

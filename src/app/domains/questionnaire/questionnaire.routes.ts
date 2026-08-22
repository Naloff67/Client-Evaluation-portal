import { Routes } from '@angular/router';

/**
 * Routes owned by the `questionnaire` domain.
 *
 * Each entry lazy-loads its own component file directly (not via the `feature`
 * barrel) so the router keeps producing one chunk per screen.
 */
export const QUESTIONNAIRE_ROUTES: Routes = [
  {
    path: '',
    title: 'Questions · CE Portal',
    loadComponent: () =>
      import('./feature/questionnaire-list/questionnaire-list.component').then(
        m => m.QuestionnaireListComponent,
      ),
  },
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'questionnaire',
    pathMatch: 'full',
  },
  {
    path: 'questionnaire',
    loadComponent: () =>
      import('./features/questionnaire/questionnaire-list/questionnaire-list.component').then(
        m => m.QuestionnaireListComponent
      ),
  },
];

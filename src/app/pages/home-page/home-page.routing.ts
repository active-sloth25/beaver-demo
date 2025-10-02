import { Routes } from '@angular/router';
import { HOME_PAGE_UI_ROUTES } from '../../shared/constants/ui-routes';

export const HOME_PAGE_ROUTES: Routes = [
  {
    path: '',
    loadChildren: () => HOME_PAGE_CHILD_ROUTES,
  },
];

// ----------------- CHILD ROUTES ---------------------
export const HOME_PAGE_CHILD_ROUTES: Routes = [
  {
    path: HOME_PAGE_UI_ROUTES.RECORD_DETAILS,
    loadComponent: () =>
      import('./components/new-record/new-record.component').then(
        (m) => m.NewRecordComponent
      ),
  },
  {
    path: `${HOME_PAGE_UI_ROUTES.RECORD_DETAILS}/:id`,
    loadComponent: () =>
      import('./components/new-record/new-record.component').then(
        (m) => m.NewRecordComponent
      ),
  },
  {
    path: '',
    loadComponent: () =>
      import('./components/main-page/main-page.component').then(
        (m) => m.MainPageComponent
      ),
  },
  {
    path: '**',
    redirectTo: HOME_PAGE_UI_ROUTES.MAIN,
  },
];

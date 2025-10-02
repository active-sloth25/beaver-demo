import { Routes } from '@angular/router';
import {
  AUTHENTICATION_UI_ROUTES,
  MAIN_APP_UI_ROUTES,
} from './shared/constants/ui-routes';
import { authGuardGuard } from './shared/guards/auth-guard.guard';

export const routes: Routes = [
  {
    path: AUTHENTICATION_UI_ROUTES.MAIN,
    loadChildren: () =>
      import('./pages/authentication/authentication.routing').then(
        (m) => m.AUTHENTICATION_ROUTES
      ),
  },
  {
    path: MAIN_APP_UI_ROUTES.MAIN,
    loadComponent: () =>
      import('./layouts/full-page/full-page.component').then(
        (m) => m.FullPageComponent
      ),
    loadChildren: () => import('./routing.index').then((m) => m.ROUTES_INDEX),
    canActivate: [authGuardGuard],
  },
  {
    path: '**',
    redirectTo: AUTHENTICATION_UI_ROUTES.MAIN,
  },
];

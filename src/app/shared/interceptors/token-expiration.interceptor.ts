import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';
import { Router } from '@angular/router';
import { AUTHENTICATION_UI_ROUTES } from '../constants/ui-routes';
import { environment } from '../../../environments/environment';
import { AUTH_API_ROUTES, DRIVER_API_ROUTES } from '../constants/api-routes';
import { clearLocalStorage } from '../utils/app.utils';

export const tokenExpirationInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    tap({
      error: (err) => {
        const excludeUrls = [
          `${environment.BACKEND_URL}/${AUTH_API_ROUTES.RESEND_OTP}`,
        ];
        const checkUrl = excludeUrls.includes(req.url);
        if (err.status === 401 && !checkUrl) {
          clearLocalStorage();
          router.navigate([AUTHENTICATION_UI_ROUTES.MAIN]);
        }
      },
    })
  );
};

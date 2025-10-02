import { HttpInterceptorFn } from '@angular/common/http';
import { setJWTToken } from '../utils/app.utils';
import { NON_TOKEN_ROUTES } from '../constants/app.constants';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const shouldSkip = NON_TOKEN_ROUTES.some((route) => req.url.includes(route));

  if (shouldSkip) {
    return next(req);
  }

  const skipAuth = req.headers.has('X-Skip-Auth');

  if (skipAuth) {
    const cleanReq = req.clone({
      headers: req.headers.delete('X-Skip-Auth'),
    });
    return next(cleanReq);
  }

  const authReq = req.clone({
    setHeaders: setJWTToken(),
  });
  return next(authReq);
};

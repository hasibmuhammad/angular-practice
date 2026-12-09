import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, from, switchMap, throwError } from 'rxjs';

const addToken = (req: HttpRequest<unknown>, token: string | null) =>
  token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  const pathname = new URL(req.url, 'http://localhost').pathname;

  if (!pathname.startsWith('/api/') || pathname.startsWith('/api/auth/')) {
    return next(req);
  }

  return next(addToken(req, auth.getAccessToken())).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) return throwError(() => error);
      if (auth.router.url.startsWith('/auth')) return throwError(() => error);

      return from(auth.refresh()).pipe(
        catchError(() => {
          auth.sessionExpired();
          return throwError(() => error);
        }),
        switchMap((newToken) => next(addToken(req, newToken))),
      );
    }),
  );
};

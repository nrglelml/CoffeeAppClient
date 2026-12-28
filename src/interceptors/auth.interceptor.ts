import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

export const authInterceptor: HttpInterceptorFn = (req,next) =>{

  const authService = inject(AuthService);
  const token = authService.getToken();

   const request = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

 return next(request).pipe(
    catchError((err: HttpErrorResponse) => {
      // Login'deki 401 "şifre yanlış" demektir, onu LoginComponent gösterir
      if (err.status === 401 && !req.url.endsWith('/login')) {
        authService.logout();
      }
      return throwError(() => err);
    }),
  );



}

import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent,
  HttpErrorResponse,
  HttpStatusCode
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import {  UserSettingsService } from '@horizon/core';
import { environment } from 'apps/horizon-monorepo/src/environments/environment';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  #userSettingsService = inject(UserSettingsService);
  #router = inject(Router);
  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const cloned = req.clone({
      setHeaders: {
        Authorization: environment.legacyToken,
        farmToken: `Bearer ${this.#userSettingsService.accessToken()}`,
        Licensekey: this.#userSettingsService.licenseKey(),
        DeviceId: '07:08:21:31:36:59'
      }
    });
    return next.handle(cloned).pipe(
      catchError((err: unknown) => {
        if (err instanceof HttpErrorResponse && err.status === HttpStatusCode.Unauthorized) {
          this. #userSettingsService.clear();
          this.#router.navigate(['/login']);
        }
        return throwError(() => err);
      })
    );
  }
}
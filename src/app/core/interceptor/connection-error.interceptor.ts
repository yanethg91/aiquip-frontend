import { inject, Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';

import { Observable, tap } from 'rxjs';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';

/** Pass untouched request through to the next request handler. */
@Injectable()
export class ConnectionErrorInterceptor implements HttpInterceptor {
  constructor(private snackService: SnackBarService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    console.log('INSIDE INTERCEPTOR');
    return next.handle(req).pipe(
      tap({
        next: (event: HttpEvent<any>) => {
          // Do something here if good
        },
        error: (event: HttpErrorResponse) => {
          if (event.status >= 500) {
            this.snackService.openSnackBar(
              'Hubo un error de conexión con el sistema',
              'error',
              {},
            );
          }
        },
      }),
    );
  }
}

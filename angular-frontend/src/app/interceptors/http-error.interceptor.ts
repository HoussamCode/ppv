import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ErrorHandlerService } from '../services/error-handler.service';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(private errorHandler: ErrorHandlerService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<any> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 0) {
          this.errorHandler.handleError(error, 'Impossible de se connecter au serveur');
        } else if (error.status >= 400 && error.status < 500) {
          this.errorHandler.handleError(error, 'Erreur de requête');
        } else if (error.status >= 500) {
          this.errorHandler.handleError(error, 'Erreur serveur');
        } else {
          this.errorHandler.handleError(error);
        }
        return throwError(() => error);
      })
    );
  }
}


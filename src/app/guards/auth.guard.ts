import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(
        private http: HttpClient,
        private router: Router,
    ) { }

    canActivate(): Observable<boolean | UrlTree> {
        return this.http.get('/api/drive-record/me', {
            responseType: 'text',
            withCredentials: true
        }).pipe(
            map(() => {
                return true;
            }),
            catchError(() => {
                return of(this.router.createUrlTree(['/about']));
            })
        );
    }
}
import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(
        private http: HttpClient,
        private router: Router,
        private authService: AuthService
    ) { }

    canActivate(): Observable<boolean | UrlTree> {

        this.authService.setLoading(true);

        return this.http.get('/api/drive-record/me', {
            withCredentials: true
        }).pipe(

            map(() => {
                this.authService.setLoading(false);
                return true;
            }),

            catchError(() => {

                this.authService.setLoading(false);

                return of(
                    this.router.createUrlTree(
                        ['/about'],
                        { queryParams: { redirect: '/drive-history/dashboard' } }
                    )
                );

            })
        );
    }
}
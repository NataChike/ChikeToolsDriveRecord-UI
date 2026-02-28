import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(private http: HttpClient) { }

    canActivate(): Observable<boolean> {
        console.log(this.http.get('/api/drive-record/me', {
            withCredentials: true
        }))
        return this.http.get('/api/drive-record/me', {
            withCredentials: true
        }).pipe(
            map(() => true),
            catchError(() => {
                window.location.href =
                    '/auth/login?redirect=' +
                    encodeURIComponent('/drive-record');
                return of(false);
            })
        );
    }
}
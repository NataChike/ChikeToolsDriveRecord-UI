import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(private http: HttpClient) { }

    canActivate(): Observable<boolean> {
        return this.http.get('/api/drive-record/me', {
            responseType: 'text', 
            withCredentials: true
        }).pipe(
            tap(res => console.log('成功', res)),
            map(() => true),
            catchError(err => {
                console.log('401発生', err);
                window.location.href =
                    '/auth/login?redirect=' +
                    encodeURIComponent('/drive-record');
                return of(false);
            })
        );
    }
}
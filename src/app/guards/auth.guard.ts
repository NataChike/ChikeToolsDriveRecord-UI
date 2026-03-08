// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';
// import { HttpClient } from '@angular/common/http';
// import { Observable, of } from 'rxjs';
// import { catchError, map, tap } from 'rxjs/operators';
// import { AuthService } from '../services/auth.service';

// @Injectable({
//     providedIn: 'root'
// })
// export class AuthGuard implements CanActivate {

//     constructor(private http: HttpClient,
//         private authService: AuthService) { }

//     canActivate(): Observable<boolean> {

//         this.authService.setLoading(true);

//         return this.http.get('/api/drive-record/me', {
//             responseType: 'text', 
//             withCredentials: true
//         }).pipe(
//             map(() => {
//                 this.authService.setLoading(false);
//                 return true;
//             }),
//             catchError(() => {
//                 window.location.href =
//                     '/auth/login?redirect=' +
//                     encodeURIComponent(window.location.pathname);
//                 return of(false);
//             })
//         );
//     }
// }
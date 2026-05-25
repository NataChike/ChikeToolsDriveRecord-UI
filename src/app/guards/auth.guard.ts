import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable, from, of } from 'rxjs';
import { catchError, switchMap, map } from 'rxjs/operators';

import { SupabaseService } from '../services/supabase.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(
        private router: Router,
        private supabaseService: SupabaseService,
    ) { }
    /**
     * 認証チェック
     * @returns true : 認証済み（Topページを開く）
     *          false : 未認証（aboutページを開く）
     */
    canActivate(): Observable<boolean | UrlTree> {
        return from(
            this.supabaseService.waitForInitialize()
        ).pipe(
            switchMap(() =>
                from(this.supabaseService.getSession())
            ),
            map(({ data }) => {
                if (data.session) {
                    return true;
                }
                return this.router.createUrlTree(['/about']);
            }),
            catchError(() => {
                return of(
                    this.router.createUrlTree(['/about'])
                );
            })
        );
    }
}
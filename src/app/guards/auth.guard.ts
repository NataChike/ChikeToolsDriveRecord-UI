import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, from, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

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
    canActivate(_route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
        const session = this.isLoginRedirect(state.url)
            ? this.supabaseService.waitForSession(5000)
            : this.supabaseService.getSession();

        return from(
            session
        ).pipe(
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

    private isLoginRedirect(url: string) {
        const currentUrl = new URL(window.location.href);
        const hashParams = new URLSearchParams(currentUrl.hash.replace(/^#/, ''));

        return url.includes('auth_callback=1') ||
            currentUrl.searchParams.has('code') ||
            hashParams.has('access_token') ||
            document.referrer.includes('/login');
    }
}

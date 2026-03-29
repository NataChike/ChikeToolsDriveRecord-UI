import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable, map } from 'rxjs';
import { CurrentuserService } from '../services/current-user.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(
        private currentUserService: CurrentuserService,
        private router: Router
    ) { }

    canActivate(): Observable<boolean | UrlTree> {

        return this.currentUserService.getCurrentUser().pipe(

            map(user => {

                if (user) {
                    return true;
                }

                return this.router.createUrlTree(
                    ['/about'],
                    { queryParams: { redirect: '/drive-history/dashboard' } }
                );

            })

        );
    }

}
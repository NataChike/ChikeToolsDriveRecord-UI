import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { from } from 'rxjs';
import { switchMap } from 'rxjs/operators';

import { SupabaseService } from '../services/supabase.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const supabaseService = inject(SupabaseService);

    return from(
        supabaseService.getAccessToken()
    ).pipe(

        switchMap(token => {

            if (!token) {
                return next(req);
            }

            const authReq = req.clone({
                setHeaders: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return next(authReq);
        })
    );
};
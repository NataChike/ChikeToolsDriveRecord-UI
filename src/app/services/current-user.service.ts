import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { catchError, shareReplay } from "rxjs/operators";

export interface CurrentUser {
    username: string;
}

@Injectable({ providedIn: 'root' })
export class CurrentuserService {

    private http = inject(HttpClient);

    private apiUrl = "/api/drive-record/me";

    private currentUser$?: Observable<CurrentUser | null>;

    getCurrentUser(): Observable<CurrentUser | null> {

        if (!this.currentUser$) {

            this.currentUser$ = this.http.get<CurrentUser>(this.apiUrl, {
                withCredentials: true
            }).pipe(

                catchError(() => of(null)),

                // 複数コンポーネントから呼ばれても1回しか通信しない
                shareReplay(1)

            );
        }

        return this.currentUser$;
    }

}
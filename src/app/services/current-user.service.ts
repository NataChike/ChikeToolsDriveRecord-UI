import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface CurrentUser {
    username: string;
}
@Injectable({ providedIn: 'root' })
export class CurrentuserService {
    private http = inject(HttpClient);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/current-user"
    getCurrentUser(): Observable<CurrentUser> {
          console.log("current user API called");
        return this.http.get<CurrentUser>(this.apiUrl);
    }
}
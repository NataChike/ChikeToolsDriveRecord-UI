import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CurrentUserRes } from "../models/current-user/current-user-res.model";

@Injectable({ providedIn: 'root' })
export class CurrentuserService {
    private http = inject(HttpClient);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/current-user"
    getCurrentUser(): Observable<CurrentUserRes> {
        return this.http.get<CurrentUserRes>(this.apiUrl);
    }
}
import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CurrentUserRes } from "../models/current-user/current-user-res.model";

@Injectable({ providedIn: 'root' })
export class CurrentuserService {
    private http = inject(HttpClient);
    private apiUrl = "/api/drive-record/current-user"
    /**
     * ログインユーザの情報取得
     * @returns ログインユーザの情報
     */
    getCurrentUser(): Observable<CurrentUserRes> {
        return this.http.get<CurrentUserRes>(this.apiUrl);
    }
}
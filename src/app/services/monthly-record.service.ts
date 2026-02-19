import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface MonthlyRecord {
    mileage: number;
    afe: number;
    yearMonth: string;
}
@Injectable({ providedIn: 'root' })
export class MonthlyRecordService {
    private http = inject(HttpClient);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/monthly-records"
    getMonthlyRecords(): Observable<MonthlyRecord[]> {
        return this.http.get<MonthlyRecord[]>(this.apiUrl);
    }

    postMonthlyRecords(record: MonthlyRecord): Observable<any> {
        return this.http.post(this.apiUrl, record);
    }
}
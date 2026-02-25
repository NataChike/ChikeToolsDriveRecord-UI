import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";

import { Observable, tap } from "rxjs";

export interface CostRecord {
    fuelAmount: number;
    fuelFee: number;
    oilFee: number;
    yearMonth: string;
}
@Injectable({ providedIn: 'root' })
export class CostRecordService {
        private http = inject(HttpClient);
        // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
        private apiUrl = "/api/drive-record/cost-records"
        records = signal<CostRecord[]>([]);

        loadMonthlyRecords(from: string, to: string): Observable<CostRecord[]> {
        let params = new HttpParams()
            .set("from", from)
            .set("to", to)
        return this.http.get<CostRecord[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));
    }
}
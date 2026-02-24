import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { CostRecordService } from "./cost-record.service";

export interface FuelRecord {
    date: string;
    amount: number;
    fee: number;
}
@Injectable({ providedIn: 'root' })
export class FuelRecordService {
    private http = inject(HttpClient);
    private costService = inject(CostRecordService);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/fuel-records"
    records = signal<FuelRecord[]>([]);

    postFuelRecords(record: FuelRecord): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(tap(() => {
            this.costService.loadMonthlyRecords().subscribe();
        }))
    }
}
import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { CostRecordService } from "./cost-record.service";

export interface OilRecord {
    date: string;
    fee: number;
}
@Injectable({ providedIn: 'root' })
export class OilRecordService {
    private http = inject(HttpClient);
    private costService = inject(CostRecordService);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/oil-records"
    records = signal<OilRecord[]>([]);

    postOilRecords(record: OilRecord): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(tap(() => {
            this.costService.loadMonthlyRecords().subscribe();
        }))
    }
}
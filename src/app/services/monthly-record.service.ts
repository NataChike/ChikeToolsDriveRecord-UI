import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { RangeService } from "./range.service";

export interface MonthlyRecord {
    mileage: number;
    afe: number;
    yearMonth: string;
}
@Injectable({ providedIn: 'root' })
export class MonthlyRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);

    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/monthly-records"
    records = signal<MonthlyRecord[]>([]);
    refresh = signal(0);
    constructor() {
        effect(() => {
            const from = this.rangeService.from();
            const to = this.rangeService.to();
            this.refresh(); // ⭐ 依存に含める

            if (!from || !to) return;
            this.loadMonthlyRecords(from, to).subscribe();
        });
    }
    loadMonthlyRecords(from: string, to: string): Observable<MonthlyRecord[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<MonthlyRecord[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));
    }

    postMonthlyRecords(record: MonthlyRecord): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
}
import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";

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
    records = signal<MonthlyRecord[]>([]);
    from = signal<string | null>(null);
    to = signal<string | null>(null);
    refresh = signal(0);
    constructor() {
        effect(() => {
            const from = this.from();
            const to = this.to();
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
    setRange(from: string, to: string) {
        this.from.set(from);
        this.to.set(to);
    }
}
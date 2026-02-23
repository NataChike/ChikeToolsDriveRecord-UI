import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { DriveChart } from "../charts/drive-chart/drive-chart";

export interface MonthlyRecord {
    mileage: number;
    afe: number;
    yearMonth: string;
}
@Injectable({ providedIn: 'root' })
export class MonthlyRecordService {
    private http = inject(HttpClient);
    private driveCharts = inject(DriveChart)
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/monthly-records"
    records = signal<MonthlyRecord[]>([]);

    getMonthlyRecords(): Observable<MonthlyRecord[]> {
        let params = new HttpParams()
            .set("from", "2025-01-01")
            .set("to", "2026-01-01")
        return this.http.get<MonthlyRecord[]>(this.apiUrl, { params });
    }

    postMonthlyRecords(record: MonthlyRecord): Observable<any> {
        return this.http.post(this.apiUrl, record)
            .pipe(
                tap(() => {
                    this.loadMonthlyRecords();
                })
            );
    }

    loadMonthlyRecords() {
        this.http.get<MonthlyRecord[]>(this.apiUrl)
            .pipe(
                tap(data => this.records.set(data))
            );
    }
}
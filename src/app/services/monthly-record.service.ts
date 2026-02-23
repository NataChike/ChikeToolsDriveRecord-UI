import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { tap } from "rxjs";

export interface MonthlyRecord {
    mileage: number;
    afe: number;
    yearMonth: string;
}
@Injectable({ providedIn: 'root' })
export class MonthlyRecordService {
    private http = inject(HttpClient);
    private apiUrl = '/api/drive-record/monthly-records';

    records = signal<MonthlyRecord[]>([]);

    loadMonthlyRecords() {
        const params = new HttpParams()
            .set('from', '2025-01-01')
            .set('to', '2026-01-01');

        return this.http.get<MonthlyRecord[]>(this.apiUrl, { params }).pipe(
            tap(data => this.records.set(data))
        );
    }

    postMonthlyRecords(record: MonthlyRecord) {
        return this.http.post<MonthlyRecord>(this.apiUrl, record).pipe(
            tap(saved => {
                this.upsertRecord(saved);
            })
        );
    }

    // yearMonth があれば更新、なければ追加
    private upsertRecord(newRecord: MonthlyRecord) {
        this.records.update(records => {
            const index = records.findIndex(
                r => r.yearMonth === newRecord.yearMonth
            );
            //追加したyearMonthが既存のデータに存在しない場合は追加
            if (index === -1) {
                return [...records, newRecord];
            }

            //追加したyearMonthが既存のデータに存在する場合は更新
            const updated = [...records];
            updated[index] = newRecord;
            return updated;
        });
    }
}
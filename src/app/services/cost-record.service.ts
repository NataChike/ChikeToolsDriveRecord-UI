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
            .set("from", `${from}-01`)
            .set('to', `${this.addOneMonth(to)}-01`);
        return this.http.get<CostRecord[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));
    }
    private addOneMonth(ym: string): string {
        const [y, m] = ym.split('-').map(Number);
        const d = new Date(y, m - 1);
        d.setMonth(d.getMonth() + 1);
        return d.toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' }).slice(0, 7);
    }
}
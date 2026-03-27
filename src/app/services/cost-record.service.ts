import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";

import { Observable, tap } from "rxjs";
import { RangeService } from "./range.service";

export interface CostRecord {
    fuelAmount: number;
    fuelFee: number;
    oilFee: number;
    yearMonth: string;
    otherCost: Record<string, number>;
}
@Injectable({ providedIn: 'root' })
export class CostRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/cost-records"
    records = signal<CostRecord[]>([]);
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
    /**
     * 指定した月範囲のコスト記録を取得
     * @param from 
     * @param to 
     * @returns 
     */
    loadMonthlyRecords(from: string, to: string): Observable<CostRecord[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<CostRecord[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));
    }
}
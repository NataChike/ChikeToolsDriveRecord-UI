import { HttpClient } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { CostRecordService } from "./cost-record.service";
import { RangeService } from "./range.service";

export interface FuelRecord {
    date: string;
    amount: number;
    fee: number;
}
@Injectable({ providedIn: 'root' })
export class FuelRecordService {
    private http = inject(HttpClient);
    private costService = inject(CostRecordService);
    private rangeService = inject(RangeService);

    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/fuel-records"
    records = signal<FuelRecord[]>([]);
    refresh = signal(0);

    //データを送信するたびに最新のデータを取得するためのコンストラクタ
    constructor() {
        effect(() => {
            const from = this.rangeService.from();
            const to = this.rangeService.to();
            this.refresh(); // ⭐ 依存に含める

            if (!from || !to) return;
            this.costService.loadMonthlyRecords(from, to).subscribe();
        });
    }
    
    /**
     * ガソリン代データをバックエンドに送信してrefreshを更新
     * @param record 
     * @returns 
     */
    postFuelRecords(record: FuelRecord): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
}
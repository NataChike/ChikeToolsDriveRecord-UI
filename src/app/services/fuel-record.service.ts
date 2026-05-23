import { HttpClient } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { CostRecordService } from "./cost-record.service";
import { RangeService } from "./range.service";
import { FuelRecordReq } from "../models/fuel-record/fuel-record-req.model";

@Injectable({ providedIn: 'root' })
export class FuelRecordService {
    private http = inject(HttpClient);
    private costService = inject(CostRecordService);
    private rangeService = inject(RangeService);
    private apiUrl = "/api/drivehistory/fuel-cost-records"
    // @note 手動リロード用 refresh.update(v => v + 1);で手動リロードできる
    refresh = signal(0);
    constructor() {
        effect(() => {
            const from = this.rangeService.from();
            const to = this.rangeService.to();
            this.refresh();

            if (!from || !to) return;
            this.costService.loadMonthlyRecords(from, to).subscribe();
        });
    }
    
    /**
     * ガソリン代データをバックエンドに送信してrefreshを更新
     * @param record 
     * @returns 
     */
    postFuelRecords(record: FuelRecordReq): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
}
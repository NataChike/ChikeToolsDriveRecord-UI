import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { forkJoin, map, Observable, tap } from "rxjs";
import { RangeService } from "./range.service";
import { CostRecordRes } from "../models/cost-record/cost-record-res.model";
import { FuelCostRecordRes } from "../models/fuel-record/fuel-cost-record-res.model";
import { OilCostRecordRes } from "../models/oil-record/oil-cost-record-res.model";
import { OtherCostRecordRes } from "../models/other-cost-record/other-cost-record-res.model";

@Injectable({ providedIn: 'root' })
export class CostRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);
    records = signal<CostRecordRes[]>([]);
    // @note 手動リロード用 refresh.update(v => v + 1);で手動リロードできる
    refresh = signal(0);
    constructor() {
        effect(() => {
            const from = this.rangeService.from();
            const to = this.rangeService.to();
            this.refresh();

            if (!from || !to) return;
            this.loadMonthlyRecords(from, to).subscribe();
        });
    }
    /**
     * 指定した月範囲のコストデータを取得
     * @param from 
     * @param to 
     * @returns 
     */
    loadMonthlyRecords(from: string, to: string): Observable<CostRecordRes[]> {
        //toを次の月の1日目に
        to = this.getNextMonth(to)

        const params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`);

        return forkJoin({
            fuel: this.loadFuelCostRecords(params),
            oil: this.loadOilCostRecords(params),
            other: this.loadOtherCostRecords(params),
        }).pipe(
            map(({ fuel, oil, other }) => {
                const monthlyMap: Record<string, CostRecordRes> = {};
                // 月初期化
                const current = new Date(from + "-01");
                const end = new Date(to + "-01");
                while (current <= end) {
                    const yyyy = current.getFullYear();
                    const mm = String(current.getMonth() + 1).padStart(2, "0");
                    const ym = `${yyyy}-${mm}`;

                    monthlyMap[ym] = {
                        year_month: ym,
                        fuelAmount: 0,
                        fuelFee: 0,
                        oilFee: 0,
                        otherCost: {},
                    };

                    current.setMonth(current.getMonth() + 1);
                }

                // fuel集計
                fuel.forEach(record => {
                    const ym = record.date.slice(0, 7);
                    if (!monthlyMap[ym]) return;
                    monthlyMap[ym].fuelAmount += record.amount;
                    monthlyMap[ym].fuelFee += record.fee;
                });

                // oil集計
                oil.forEach(record => {
                    const ym = record.date.slice(0, 7);
                    if (!monthlyMap[ym]) return;
                    monthlyMap[ym].oilFee += record.fee;
                });

                // other集計
                other.forEach(record => {
                    const ym = record.date.slice(0, 7);
                    if (!monthlyMap[ym]) return;
                    const costName = record.costname;
                    monthlyMap[ym].otherCost[costName] ??= 0;
                    monthlyMap[ym].otherCost[costName] += record.cost;
                });

                const result = Object.values(monthlyMap);

                // signal更新
                this.records.set(result);

                // Observable<CostRecordRes[]> を返す
                return result;
            })
        );
    }


    loadFuelCostRecords(params: HttpParams): Observable<FuelCostRecordRes[]> {
        const apiUrl = "/api/drivehistory/fuel-cost-records"
        return this.http.get<FuelCostRecordRes[]>(apiUrl, { params });
    }

    loadOilCostRecords(params: HttpParams): Observable<OilCostRecordRes[]> {
        const apiUrl = "/api/drivehistory/oil-cost-records"
        return this.http.get<OilCostRecordRes[]>(apiUrl, { params });
    }

    loadOtherCostRecords(params: HttpParams): Observable<OtherCostRecordRes[]> {
        const apiUrl = "/api/drivehistory/other-cost-records"
        return this.http.get<OtherCostRecordRes[]>(apiUrl, { params });
    }

    getNextMonth(to: string): string {
        const toDate = new Date(to + "-01");
        toDate.setMonth(toDate.getMonth() + 1);

        const toYear = toDate.getFullYear();
        const toMonth = String(toDate.getMonth() + 1).padStart(2, "0");

        return `${toYear}-${toMonth}`;
    }
}
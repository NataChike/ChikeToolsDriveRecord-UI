import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { catchError, Observable, of, tap } from "rxjs";
import { RangeService } from "./range.service";
import { CostRecordRes } from "../models/cost-record/cost-record-res.model";
import { SupabaseService } from "./supabase.service";

@Injectable({ providedIn: 'root' })
export class CostRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);
    private supabaseService = inject(SupabaseService);
    private apiUrl = "/api/drivehistory/cost-records"
    records = signal<CostRecordRes[]>([]);
    // @note 手動リロード用 refresh.update(v => v + 1);で手動リロードできる
    refresh = signal(0);
    constructor() {
        effect(() => {
            const from = this.rangeService.from();
            const to = this.rangeService.to();
            this.refresh();
            this.supabaseService.authReady();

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
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<CostRecordRes[]>(this.apiUrl, { params })
            .pipe(
                tap(data => this.records.set(data)),
                catchError(() => {
                    this.records.set([]);
                    return of([]);
                })
            );
    }
}

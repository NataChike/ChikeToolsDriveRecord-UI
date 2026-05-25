import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { catchError, Observable, of, tap } from "rxjs";
import { RangeService } from "./range.service";
import { MovementRecordRes } from "../models/movement-record/movement-record-res.model";
import { MovementRecordReq } from "../models/movement-record/movement-record-req.model";
import { SupabaseService } from "./supabase.service";

@Injectable({ providedIn: 'root' })
export class MovementRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);
    private supabaseService = inject(SupabaseService);
    private apiUrl = "/api/drivehistory/movement-records"
    records = signal<MovementRecordRes[]>([]);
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
     * 指定した月範囲の走行データを取得
     * @param from 
     * @param to 
     * @returns 
     */
    loadMonthlyRecords(from: string, to: string): Observable<MovementRecordRes[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<MovementRecordRes[]>(this.apiUrl, { params })
            .pipe(
                tap(data => this.records.set(data)),
                catchError(() => {
                    this.records.set([]);
                    return of([]);
                })
            );
    }

    /**
     * 走行データをバックエンドに送信してrefreshを更新
     * @param record 
     * @returns 
     */
    postMovementRecords(record: MovementRecordReq): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
}

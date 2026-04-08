import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { RangeService } from "./range.service";
import { MovementRecordRes } from "../models/movement-record/movement-record-res.model";
import { MovementRecordReq } from "../models/movement-record/movement-record-req.model";

@Injectable({ providedIn: 'root' })
export class MovementRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);

    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/movement-records"
    records = signal<MovementRecordRes[]>([]);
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
    loadMonthlyRecords(from: string, to: string): Observable<MovementRecordRes[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<MovementRecordRes[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));
    }

    postMovementRecords(record: MovementRecordReq): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
}
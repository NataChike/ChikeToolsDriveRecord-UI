import { HttpClient } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { CostRecordService } from "./cost-record.service";

export interface FuelRecord {
    date: string;
    amount: number;
    fee: number;
}
@Injectable({ providedIn: 'root' })
export class FuelRecordService {
    private http = inject(HttpClient);
    private costService = inject(CostRecordService);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/fuel-records"
    records = signal<FuelRecord[]>([]);
    from = signal<string | null>(null);
    to = signal<string | null>(null);
    refresh = signal(0);
    constructor() {
        effect(() => {
            const from = this.from();
            const to = this.to();
            this.refresh(); // ⭐ 依存に含める

            if (!from || !to) return;
            this.costService.loadMonthlyRecords(from, to).subscribe();
        });
    }
    postFuelRecords(record: FuelRecord): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
        setRange(from: string, to: string) {
        this.from.set(from);
        this.to.set(to);
    }
}
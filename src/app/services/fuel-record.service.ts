import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

export interface FuelRecord {
    date: string;
    mileage: number;
    fuelAmount: number;
}
@Injectable({ providedIn: 'root' })
export class FuelRecordService {
    private http = inject(HttpClient);
    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
}
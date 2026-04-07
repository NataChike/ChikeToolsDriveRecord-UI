import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { RangeService } from "./range.service";

export interface PlaceRecord {
    name: string;
    address: string;
    prefecture: string;
    latitude: number;
    longitude: number;
    date: string;
}

export interface Place {
    id: number;
    name: string;
    address: string;
    prefecture: string;
    latitude: number;
    longitude: number;
    date: string;
}

@Injectable({ providedIn: 'root' })
export class PlaceRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);

    // このサービスは、`this.http` を介して HTTP リクエストを実行できるようになりました。
    private apiUrl = "/api/drive-record/place-records"
    records = signal<PlaceRecord[]>([]);
    refresh = signal(0);

    //データを送信するたびに最新のデータを取得するためのコンストラクタ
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
     * 指定した月範囲の訪問場所を取得
     * @param from 
     * @param to 
     * @returns 
     */
    loadMonthlyRecords(from: string, to: string): Observable<Place[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<Place[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));
    }

    /**
     * 指定した月範囲の訪問場所を取得(県指定)
     * @param from 
     * @param to 
     * @param pref 
     * @returns 
     */
    loadMonthlyRecordsByPrefecture(from: string, to: string, pref: string): Observable<Place[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`)
        return this.http.get<Place[]>(this.apiUrl + '/prefecture' + pref)
            .pipe(tap(data => this.records.set(data)));
    }

    /**
     * 訪問場所データをバックエンドに送信してrefreshを更新
     * @param record 
     * @returns 
     */
    postFuelRecords(record: PlaceRecord): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }
}
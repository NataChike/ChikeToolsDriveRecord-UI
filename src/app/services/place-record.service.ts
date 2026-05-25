import { Injectable, effect, inject, signal } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { catchError, Observable, switchMap, map, of, tap } from "rxjs";

import * as turf from "@turf/turf";
import { RangeService } from "./range.service";
import { PlaceRecordRes } from "../models/place-record/place-record-res.model";
import { PlaceRecordReq } from "../models/place-record/place-record-req.model";
import { SupabaseService } from "./supabase.service";



@Injectable({providedIn: "root"})
export class PlaceRecordService {
    private http = inject(HttpClient);
    private rangeService = inject(RangeService);
    private supabaseService = inject(SupabaseService);
    private apiUrl = "/api/drivehistory/place-records";
    records = signal<PlaceRecordRes[]>([]);
    // @note 手動リロード用 refresh.update(v => v + 1);で手動リロードできる
    refresh = signal(0);
    private prefecturesGeoJson: any;
    constructor() {
        this.http.get('json/prefectures.geojson')
            .subscribe(data => this.prefecturesGeoJson = data);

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
     * 指定した月範囲の訪問場所データを取得
     * @param from 
     * @param to 
     * @returns 
     */
    loadMonthlyRecords(from: string, to: string): Observable<PlaceRecordRes[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`);
        return this.http.get<PlaceRecordRes[]>(this.apiUrl, { params })
            .pipe(
                tap(data => this.records.set(data)),
                catchError(() => {
                    this.records.set([]);
                    return of([]);
                })
            );
    }

    /**
     * 
     * @param from 指定した月範囲の都道府県別訪問場所データを取得
     * @param to 
     * @param pref 
     * @returns 
     */
    loadMonthlyRecordsByPrefecture(from: string, to: string, pref: string): Observable<PlaceRecordRes[]> {
        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`);
        return this.http.get<PlaceRecordRes[]>(
            `${this.apiUrl}/prefecture/${pref}`,
            { params }
        ).pipe(tap(data => this.records.set(data)));
    }

    /**
     * openstreetmapによって住所から緯度経度を取得
     * @param address 
     * @returns 
     */
    geocodeAddress(address: string): Observable<any[]> {
        const url = "https://nominatim.openstreetmap.org/search";
        const params = new HttpParams()
            .set("q", address)
            .set("format", "json")
            .set("limit", "1");
        return this.http.get<any[]>(url, { params });
    }

    /**
     * openstreetmapによって緯度経度から住所を取得
     * @param lat 
     * @param lon 
     * @returns 
     */
    reverseGeocode(lat: number, lon: number): Observable<string> {
        const url = "https://nominatim.openstreetmap.org/reverse";
        const params = new HttpParams()
            .set("lat", lat)
            .set("lon", lon)
            .set("format", "json");
        return this.http.get<any>(url, { params }).pipe(
            map(res => res?.display_name ?? "")
        );
    }

    /**
     * turfによって緯度経度から都道府県を取得
     * @param lat 
     * @param lon 
     * @returns 
     */
    getPrefectureFromLatLng(lat: number, lon: number): string {
        if (!this.prefecturesGeoJson) {
            return "";
        }
        const point = turf.point([lon, lat]);
        for (const feature of this.prefecturesGeoJson.features) {
            const polygon = feature;
            if (turf.booleanPointInPolygon(point, polygon)) {
                return feature.properties.name;
            }
        }
        return "";
    }

    /**
     * 訪問場所データをバックエンドに送信してrefreshを更新
     * @param record 
     * @returns 
     */
    postPlaceRecords(record: PlaceRecordReq): Observable<any> {
        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );
    }

    /**
     * 入力データを編集して保存
     * @param name 
     * @param address 
     * @param date 
     * @returns 
     */
    createPlaceRecordFromAddress(
        name: string,
        address: string,
        date: string
    ): Observable<any> {
        return this.geocodeAddress(address).pipe(
            switchMap((geo: any[]) => {
                if (!geo.length) {
                    alert('住所が見つかりません');
                }
                const lat = Number(geo[0].lat);
                const lon = Number(geo[0].lon);
                const pref = this.getPrefectureFromLatLng(lat, lon);
                const record: PlaceRecordReq = {
                    name: name,
                    address: address,
                    prefecture: pref,
                    latitude: lat,
                    longitude: lon,
                    date: date
                };
                return this.postPlaceRecords(record);
            })
        );
    }
}

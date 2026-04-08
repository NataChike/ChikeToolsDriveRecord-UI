import { Injectable, effect, inject, signal } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable, switchMap, map, tap } from "rxjs";

import * as turf from "@turf/turf";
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
@Injectable({
    providedIn: "root"
})
export class PlaceRecordService {

    private http = inject(HttpClient);
    private rangeService = inject(RangeService);
    private apiUrl = "/api/drive-record/place-records";
    records = signal<PlaceRecord[]>([]);
    refresh = signal(0);
    // 都道府県ポリゴン
    private prefecturesGeoJson: any;

    constructor() {

        // GeoJSONロード
        this.http.get('json/prefectures.geojson')
            .subscribe(data => this.prefecturesGeoJson = data);

        effect(() => {

            const from = this.rangeService.from();
            const to = this.rangeService.to();
            this.refresh();

            if (!from || !to) return;

            this.loadMonthlyRecords(from, to).subscribe();

        });

    }

    loadMonthlyRecords(from: string, to: string): Observable<Place[]> {

        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`);

        return this.http.get<Place[]>(this.apiUrl, { params })
            .pipe(tap(data => this.records.set(data)));

    }
    loadMonthlyRecordsByPrefecture(from: string, to: string, pref: string): Observable<Place[]> {

        let params = new HttpParams()
            .set("from", `${from}-01`)
            .set("to", `${to}-01`);

        return this.http.get<Place[]>(
            `${this.apiUrl}/prefecture/${pref}`,
            { params }
        ).pipe(tap(data => this.records.set(data)));

    }
    /**
     * 住所 → 緯度経度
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
     * 緯度経度 → 住所
     */
    reverseGeocode(lat: number, lon: number): Observable<any> {

        const url = "https://nominatim.openstreetmap.org/reverse";

        const params = new HttpParams()
            .set("lat", lat)
            .set("lon", lon)
            .set("format", "json");

        return this.http.get<any>(url, { params });

    }

    /**
     * 緯度経度 → 住所文字列
     */
    getAddressFromLatLng(lat: number, lon: number): Observable<string> {

        return this.reverseGeocode(lat, lon).pipe(
            map(res => res?.display_name ?? "")
        );

    }

    /**
     * turfで都道府県判定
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
     * DB登録
     */
    postPlaceRecords(record: PlaceRecord): Observable<any> {

        return this.http.post(this.apiUrl, record);

    }

    /**
     * 住所 → 緯度経度 → 都道府県判定 → DB登録
     */
    createPlaceRecordFromAddress(
        name: string,
        address: string,
        date: string
    ): Observable<any> {

        return this.geocodeAddress(address).pipe(

            switchMap((geo: any[]) => {

                if (!geo.length) {
                    throw new Error("住所が見つかりません");
                }

                const lat = Number(geo[0].lat);
                const lon = Number(geo[0].lon);

                // ⭐ turfで都道府県判定
                const pref = this.getPrefectureFromLatLng(lat, lon);

                const record: PlaceRecord = {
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
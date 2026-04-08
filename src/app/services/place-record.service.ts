import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap, switchMap } from "rxjs";
import { RangeService } from "./range.service";

import * as turf from "@turf/turf";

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

    private apiUrl = "/api/drive-record/place-records";

    records = signal<PlaceRecord[]>([]);
    refresh = signal(0);

    // GeoJSON保持
    japanGeoJson: any;

    constructor() {

        // GeoJSONロード
        this.http.get("assets/japan.geojson")
            .subscribe(data => this.japanGeoJson = data);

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

    postPlaceRecords(record: PlaceRecord): Observable<any> {

        return this.http.post(this.apiUrl, record).pipe(
            tap(() => this.refresh.update(v => v + 1))
        );

    }

    geocodeAddress(address: string): Observable<any[]> {

        const url = "https://nominatim.openstreetmap.org/search";

        let params = new HttpParams()
            .set("q", address)
            .set("format", "json")
            .set("limit", "1");

        return this.http.get<any[]>(url, { params });

    }

    /**
     * 緯度経度から都道府県取得（GeoJSON判定）
     */
    getPrefectureFromLatLng(lat: number, lon: number): string {

        if (!this.japanGeoJson) return "";

        const point = turf.point([lon, lat]);

        for (const feature of this.japanGeoJson.features) {

            if (turf.booleanPointInPolygon(point, feature)) {

                return feature.properties.name;

            }

        }

        return "";

    }

    /**
     * 住所 → 緯度経度 → 都道府県判定 → 登録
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

                // GeoJSONから都道府県取得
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
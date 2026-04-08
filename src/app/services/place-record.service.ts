import { HttpClient, HttpParams } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { Observable, tap, switchMap, map } from "rxjs";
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

    private apiUrl = "/api/drive-record/place-records";

    records = signal<PlaceRecord[]>([]);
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

    reverseGeocode(lat: number, lon: number): Observable<any> {

        const url = "https://nominatim.openstreetmap.org/reverse";

        let params = new HttpParams()
            .set("lat", lat)
            .set("lon", lon)
            .set("format", "json");

        return this.http.get<any>(url, { params });

    }

    getAddressFromLatLng(lat: number, lon: number): Observable<string> {

        return this.reverseGeocode(lat, lon).pipe(
            map((res: any) => {

                // display_name は完全住所
                return res.display_name ?? "";

            })
        );

    }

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

                return this.reverseGeocode(lat, lon).pipe(

                    switchMap((rev: any) => {
                        console.log(rev.address);
                        const pref = rev.address?.state ?? rev.address?.prefecture ?? "";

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

            })

        );

    }

}
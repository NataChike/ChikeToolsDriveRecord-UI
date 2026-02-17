import { Routes } from '@angular/router';
import { MontlyRecord } from './montly-record/montly-record';
import { FuelRecord } from './fuel-record/fuel-record';
import { OilRecord } from './oil-record/oil-record';
import { PlaceRecord } from './place-record/place-record';


export const recordsRoutes: Routes = [
    {
        path: "monthly-record",
        title: "ドライブレコード | 月次登録",
        component: MontlyRecord
    },
    {
        path: "fuel-record",
        title: "ドライブレコード | ガソリン代登録",
        component: FuelRecord
    },
    {
        path: "oil-record",
        title: "ドライブレコード | オイル代登録",
        component: OilRecord
    },
    {
        path: "place-record",
        title: "ドライブレコード | ドライブ先登録",
        component: PlaceRecord
    }
];

import { Routes } from '@angular/router';
import { MovementRecord } from './movement-record/movement-record';
import { FuelRecord } from './fuel-record/fuel-record';
import { OilRecord } from './oil-record/oil-record';
import { PlaceRecord } from './place-record/place-record';


export const recordsRoutes: Routes = [
    {
        path: "movement-record",
        title: "ドライブレコード | 走行登録",
        component: MovementRecord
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

import { Routes } from '@angular/router';
import { Records } from './records/records';
import { recordsRoutes } from './records/records.routes';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard,
        children: recordsRoutes

    }
];

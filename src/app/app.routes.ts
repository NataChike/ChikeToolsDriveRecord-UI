import { Routes } from '@angular/router';
import { recordsRoutes } from './records/records.routes';
import { Dashboard } from './dashboard/dashboard';
// import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard,
        // canActivate: [AuthGuard],
        children: recordsRoutes

    }
];

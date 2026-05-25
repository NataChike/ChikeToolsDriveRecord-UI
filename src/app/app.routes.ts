import { Routes } from '@angular/router';
import { recordsRoutes } from './records/records.routes';
import { Dashboard } from './dashboard/dashboard';
import { AuthGuard } from './guards/auth.guard';
import { About } from './about/about';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard,
        canActivate: [AuthGuard],
        children: recordsRoutes

    },
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [AuthGuard],
        children: recordsRoutes
    },
    {
        path: 'about',
        component: About
    },
    {
        path: '**',
        redirectTo: ''
    }
];

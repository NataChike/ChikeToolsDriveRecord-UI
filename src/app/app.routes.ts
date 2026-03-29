import { Routes } from '@angular/router';
import { recordsRoutes } from './records/records.routes';
import { Dashboard } from './dashboard/dashboard';
import { AuthGuard } from './guards/auth.guard';
import { About } from './about/about';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'about',
        pathMatch: 'full'
    },

    {
        path: 'about',
        component: About
    },

    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [AuthGuard],
        children: recordsRoutes
    },

    {
        path: '**',
        redirectTo: 'about'
    }

];

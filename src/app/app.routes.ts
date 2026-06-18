import { Routes } from '@angular/router';
import { MainPage } from './modules/main-page/main-page';
import { AgentsList } from './modules/agents/pages/agents-list/agents-list';
import { CallsList } from './modules/calls/pages/calls-list/calls-list';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'main',
        pathMatch: 'full'
    },
    {
        path: 'main',
        component: MainPage
    },
    {
        path: 'claims',
        loadChildren: () => import('./modules/claims/claims.route').then(m => m.claimModuleRoutes)
    },
    {
        path: 'agents',
        component: AgentsList
    },
    {
        path: 'calls',
        component: CallsList
    }
];

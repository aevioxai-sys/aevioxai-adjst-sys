import { Routes } from "@angular/router";
import { ClaimDashboard } from "./pages/claim-dashboard/claim-dashboard";
import { ClaimDetail } from "./pages/claim-detail/claim-detail";

export const claimModuleRoutes: Routes = [
    {
        path: '',
        component: ClaimDashboard
    },
    {
        path: ':id',
        component: ClaimDetail
    }
];

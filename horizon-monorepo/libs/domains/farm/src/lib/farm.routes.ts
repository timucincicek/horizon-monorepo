import { Route } from "@angular/router";
import { ReportsComponent } from "./farm-reports/farm-reports";
import { ContextMenuItems, ModuleRoot } from '@horizon/ng-components';
import { Provider } from "@angular/core";
import { FarmDashboard } from "./farm-dashboard/farm-dashboard";

export const ModuleContext: Provider = {
  provide: ContextMenuItems,
  useValue: {
    label: 'Farm',
    routerLink: 'farm',
    children: [{
      label: 'Dasboard',
      routerLink: 'farm/dashboard'
    }, {
      label: 'Reports',
      routerLink: 'farm/reports'
    }]
  } as ContextMenuItems
};

export const FARM_ROUTES: Route[] = [
  {
    path: '', component: ModuleRoot, providers: [ModuleContext],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: FarmDashboard },
      { path: 'reports', component: ReportsComponent },
    ]
  }
];
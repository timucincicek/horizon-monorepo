import { inject, Provider } from '@angular/core';
import { Route, Router } from '@angular/router';
import { AuthService } from '@horizon/auth';
import { Login } from '@horizon/auth';
import { AppPageTemplate, Icon, MainNavigationItems, NavigationLinkItems } from '@horizon/ng-components';

const MainNavigation: Provider = {
  provide: MainNavigationItems, useValue: [
    {
      leadingIcon: Icon.Barn,
      label: 'Farm',
      routerLink: 'farm'
    },
    /*  {
       leadingIcon: Icon.Reproduction_Check,
       label: 'Reprodution',
       routerLink: 'reproduction/dashboard'
     },
     {
       leadingIcon: Icon.Health_Report,
       label: 'Health',
       routerLink: 'health/dashboard'
     },
     {
       leadingIcon: Icon.Feed,
       label: 'Feeding',
       routerLink: 'feeding/dashboard'
     } */
  ] as NavigationLinkItems
};

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'farm/dashboard' },
  {
    path: '',
    component: AppPageTemplate,
    providers: [
      MainNavigation
    ],
    children: [
      {
        path: 'farm',
        canMatch: [() => {
          const auth = inject(AuthService);
          const router = inject(Router);
          return auth.isLoggedIn()
            ? true
            : router.parseUrl('/login');
        }],
        loadChildren: () => import('@horizon/farm').then(m => m.FARM_ROUTES)
      },
    /*   {
         path: '**',
         redirectTo: 'farm/dashboard'
       }  */
    ],
  },
  {
    path: 'login',
    component: Login,
    canActivate: [() => {
      const auth = inject(AuthService);
      const router = inject(Router);
      return auth.isLoggedIn()
        ? router.parseUrl('/farm/dashboard')
        : true;
    }]
  },
  /*   { path: '**', redirectTo: '' } */
];

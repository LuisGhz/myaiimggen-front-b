import { Routes } from '@angular/router';

export const AuthRoutes: Routes = [
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login-page').then((m) => m.LoginPage),
      },
      {
        path: 'success',
        loadComponent: () => import('./pages/success/success-page').then((m) => m.SuccessPage),
      },
    ],
  },
];

import { Routes } from '@angular/router';

export const AuthRoutes: Routes = [
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/login').then((m) => m.LoginComponent),
      },
    ],
  },
];

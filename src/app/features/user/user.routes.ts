import { Routes } from '@angular/router';

export const UserRoutes: Routes = [
  {
    path: 'user',
    loadComponent: () => import('./layouts/user-layout/user-layout').then((m) => m.UserLayout),
    children: [
      {
        path: '',
        title: 'User Profile',
        loadComponent: () => import('./pages/user-page/user-page').then((m) => m.UserPage),
      },
    ],
  },
];

import { Routes } from '@angular/router';

export const AIImgGenRoutes: Routes = [
  {
    path: 'aiimggen',
    loadComponent: () => import('./layout/aiimggen-layout/aiimggen-layout').then((m) => m.AiimggenLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/welcome/welcome-page').then((m) => m.WelcomePage),
      },
    ],
  },
];

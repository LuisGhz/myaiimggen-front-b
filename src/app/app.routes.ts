import { Routes } from '@angular/router';
import { AIImgGenRoutes } from './features/aiimggen/aiimggen.route';

export const routes: Routes = [
  ...AIImgGenRoutes,
  {
    path: '**',
    redirectTo: 'aiimggen',
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'aiimggen',
  },
];

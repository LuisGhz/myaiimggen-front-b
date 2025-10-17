import { Routes } from '@angular/router';
import { AIImgGenRoutes } from './features/aiimggen/aiimggen.routes';
import { UserRoutes } from './features/user/user.routes';

export const routes: Routes = [
  ...UserRoutes,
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

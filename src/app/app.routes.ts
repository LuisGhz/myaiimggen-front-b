import { Routes } from '@angular/router';
import { AuthRoutes } from './features/auth/auth.routes';
import { AIImgGenRoutes } from './features/aiimggen/aiimggen.routes';
import { UserRoutes } from './features/user/user.routes';

export const routes: Routes = [
  ...AuthRoutes,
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

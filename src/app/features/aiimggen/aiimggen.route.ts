import { Routes } from '@angular/router';

export const AIImgGenRoutes: Routes = [
  {
    path: 'aiimggen',
    loadComponent: () =>
      import('./layout/aiimggen-layout/aiimggen-layout').then((m) => m.AiimggenLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/welcome/welcome-page').then((m) => m.WelcomePage),
        title: 'My AI Image Generator',
      },
      {
        path: 'image-gen',
        loadComponent: () =>
          import('./pages/image-gen-page/image-gen-page').then((m) => m.ImageGenPage),
        title: 'Generate Images',
      },
      {
        path: 'image-gen/:id',
        loadComponent: () =>
          import('./pages/image-gen-page/image-gen-page').then((m) => m.ImageGenPage),
        title: 'Generate Images',
      },
      {
        path: 'my-images',
        loadComponent: () =>
          import('./pages/my-images-page/my-images-page').then((m) => m.MyImagesPage),
        title: 'My Generated Images',
      },
    ],
  },
];

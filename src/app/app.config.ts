import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import { withNgxsReduxDevtoolsPlugin } from '@ngxs/devtools-plugin';
import { withNgxsStoragePlugin, NgxsStoragePluginOptions } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { AuthState } from '@store/auth/auth.state';
import { jwtInterceptor } from './core/interceptors/jwt-interceptor';

registerLocaleData(en);
const storageOptions: NgxsStoragePluginOptions = {
  keys: ['auth'],
  serialize: JSON.stringify,
  deserialize: JSON.parse,
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideNzI18n(en_US),
    provideAnimationsAsync(),
    provideHttpClient(withFetch(), withInterceptors([jwtInterceptor])),
    provideStore(
      [AuthState],
      withNgxsStoragePlugin(storageOptions),
      withNgxsReduxDevtoolsPlugin({
        name: 'NGXS AI Image Generator',
        disabled: false,
      })
    ),
  ],
};

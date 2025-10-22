import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { withNgxsReduxDevtoolsPlugin } from '@ngxs/devtools-plugin';
import { withNgxsStoragePlugin, NgxsStoragePluginOptions } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { AuthState } from '@store/auth/auth.state';

registerLocaleData(en);
const storageOptions: NgxsStoragePluginOptions = {
  keys: ['auth'],
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideNzI18n(en_US),
    provideAnimationsAsync(),
    provideHttpClient(withFetch()),
    provideStore([AuthState], withNgxsReduxDevtoolsPlugin(), withNgxsStoragePlugin(storageOptions)),
  ],
};

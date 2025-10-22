import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';
import { RefreshRes } from '../models/refresh-res.model';
import { UserDataRes } from '../models/user-data-res.model';

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  #httpClient = inject(HttpClient);

  refreshToken(refreshToken: string) {
    return firstValueFrom(this.#httpClient.post<RefreshRes>('/api/auth/refresh', { refreshToken }));
  }

  logout(refreshToken: string) {
    return firstValueFrom(
      this.#httpClient.post(`${environment.apiUrl}/auth/logout`, { refreshToken })
    );
  }

  getUserData() {
    return firstValueFrom(this.#httpClient.get<UserDataRes>(`${environment.apiUrl}/auth/me`));
  }
}

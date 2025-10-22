import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthRes } from '../models/auth-res.model';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  #httpClient = inject(HttpClient);

  refreshToken(refreshToken: string) {
    return firstValueFrom(this.#httpClient.post<AuthRes>('/api/auth/refresh', { refreshToken }));
  }

  logout(refreshToken: string) {
    return firstValueFrom(
      this.#httpClient.post(`${environment.apiUrl}/auth/logout`, { refreshToken })
    );
  }
}

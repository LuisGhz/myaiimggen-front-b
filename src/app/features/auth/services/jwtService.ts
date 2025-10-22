import { inject, Injectable } from '@angular/core';
import { Store } from '@ngxs/store';
import { fromUnixTime } from 'date-fns';
import { AuthState } from '@store/auth/auth.state';

@Injectable({
  providedIn: 'root',
})
export class JwtService {
  #store = inject(Store);
  #jwtPayload = this.#store.selectSignal(AuthState.getJwtPayload);

  isJwtPresent(): boolean {
    return !!this.#jwtPayload();
  }

  isJwtExpired(): boolean {
    const { exp } = this.#jwtPayload()!;
    return fromUnixTime(exp) < new Date();
  }

  isRefreshTokenExpired(): boolean {
    if (!this.#jwtPayload()) return true;
    const { expires_in } = this.#jwtPayload()!;
    return new Date(expires_in) < new Date();
  }

  getRefreshToken() {
    const refreshToken = this.#store.selectSignal(AuthState.getRefreshToken)();
    return refreshToken;
  }
}

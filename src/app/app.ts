import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthApi } from '@features/auth/services/authApi';
import { JwtService } from '@features/auth/services/jwtService';
import { dispatch } from '@ngxs/store';
import { AuthActions } from '@store/auth/auth.actions';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  #jwtService = inject(JwtService);
  #authApi = inject(AuthApi);
  #successRefresh = dispatch(AuthActions.SuccessRefresh);
  #logout = dispatch(AuthActions.Logout);
  #intervalSub?: Subscription;

  ngOnInit(): void {
    this.#watchTokens();
  }

  #watchTokens() {
    this.#intervalSub = interval(30000).subscribe(() => {
      if (!this.#jwtService.isJwtPresent()) return;
      if (this.#jwtService.isJwtExpired()) this.#refreshTokensIfApply();
    });
  }

  async #refreshTokensIfApply() {
    if (this.#jwtService.getRefreshToken() && !this.#jwtService.isRefreshTokenExpired()) {
      const res = await this.#authApi.refreshToken(this.#jwtService.getRefreshToken()!);
      this.#successRefresh(res);
    }

    if (this.#jwtService.isRefreshTokenExpired()) {
      this.#authApi.logout(this.#jwtService.getRefreshToken()!);
      this.#logout();
    }
  }

  ngOnDestroy(): void {
    this.#intervalSub?.unsubscribe();
  }
}

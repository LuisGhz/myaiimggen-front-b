import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthApi } from '@features/auth/services/authApi';
import { dispatch } from '@ngxs/store';
import { AuthActions } from '@store/auth/auth.actions';

@Component({
  selector: 'app-success-page',
  template: ``,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuccessPage implements OnInit {
  #activatedRoute = inject(ActivatedRoute);
  #router = inject(Router);
  #authApi = inject(AuthApi);
  successLogin = dispatch(AuthActions.SuccessLogin);
  saveUserData = dispatch(AuthActions.SaveUserData);

  ngOnInit(): void {
    this.#activatedRoute.queryParams
      .subscribe((params) => {
        const jwt_token = params['jwt_token'] as string;
        const refresh_token = params['refresh_token'] as string;
        const expires_in = Number(params['expires_in']);
        this.successLogin({ jwt_token, refresh_token, expires_in })
          .subscribe(() => this.#getUserDataAndRedirect())
          .unsubscribe();
      })
      .unsubscribe();
  }

  async #getUserDataAndRedirect() {
    const res = await this.#authApi.getUserData();
    this.saveUserData(res);
    this.#router.navigateByUrl('/aiimggen', { replaceUrl: true });
  }
}

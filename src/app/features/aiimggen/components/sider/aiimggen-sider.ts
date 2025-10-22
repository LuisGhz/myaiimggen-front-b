import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthApi } from '@features/auth/services/authApi';
import { dispatch, Store } from '@ngxs/store';
import { AuthActions } from '@store/auth/auth.actions';

@Component({
  selector: 'app-aiimggen-sider',
  imports: [RouterLink],
  templateUrl: './aiimggen-sider.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AIImgGenSider {
  #store = inject(Store);
  #authApi = inject(AuthApi);
  #logout = dispatch(AuthActions.Logout);
  #router = inject(Router);

  async closeSession() {
    const refreshToken = this.#store.selectSnapshot((state) => state.auth.refresh_token);
    await this.#authApi.logout(refreshToken);
    this.#logout();
    this.#router.navigate(['/auth/login']);
  }
}

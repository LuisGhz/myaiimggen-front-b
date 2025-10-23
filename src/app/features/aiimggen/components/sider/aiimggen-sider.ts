import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { dispatch, Store } from '@ngxs/store';
import { AuthActions } from '@store/auth/auth.actions';
import { AuthState } from '@store/auth/auth.state';

@Component({
  selector: 'app-aiimggen-sider',
  imports: [RouterLink],
  templateUrl: './aiimggen-sider.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AIImgGenSider {
  #logout = dispatch(AuthActions.Logout);
  #router = inject(Router);
  #store = inject(Store);
  userData = this.#store.selectSignal(AuthState.getUserData);

  async closeSession() {
    this.#logout();
    this.#router.navigate(['/auth/login']);
  }
}

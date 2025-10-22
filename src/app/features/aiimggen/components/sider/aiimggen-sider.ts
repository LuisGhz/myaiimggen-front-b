import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { dispatch } from '@ngxs/store';
import { AuthActions } from '@store/auth/auth.actions';

@Component({
  selector: 'app-aiimggen-sider',
  imports: [RouterLink],
  templateUrl: './aiimggen-sider.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AIImgGenSider {
  #logout = dispatch(AuthActions.Logout);
  #router = inject(Router);

  async closeSession() {
    this.#logout();
    this.#router.navigate(['/auth/login']);
  }
}

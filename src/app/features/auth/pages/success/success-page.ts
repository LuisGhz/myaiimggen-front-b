import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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
  successLogin = dispatch(AuthActions.SuccessLogin);

  ngOnInit(): void {
    this.#activatedRoute.queryParams
      .subscribe((params) => {
        const jwt_token = params['jwt_token'] as string;
        const refresh_token = params['refresh_token'] as string;
        const expires_in = params['expires_in'] as string;
        this.successLogin({ jwt_token, refresh_token, expires_in })
          .subscribe(() => this.#router.navigateByUrl('/aiimggen', { replaceUrl: true }))
          .unsubscribe();
      })
      .unsubscribe();
  }
}

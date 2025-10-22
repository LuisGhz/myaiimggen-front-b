import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn, Router } from '@angular/router';
import { dispatch, Store } from '@ngxs/store';
import { AuthActions } from '@store/auth/auth.actions';
import { AuthState } from '@store/auth/auth.state';

export const authGuard: CanActivateFn = (route, state) => {
  const store = inject(Store);
  const router = inject(Router);
  const logout = dispatch(AuthActions.Logout);
  const isAuthenticated = store.selectSnapshot(AuthState.isAuthenticated);

  if (!isAuthenticated) {
    logout();
    router.navigate(['/auth/login']);
  }

  return isAuthenticated;
};

export const authGuardChild: CanActivateChildFn = (childRoute, state) => {
  const store = inject(Store);
  const router = inject(Router);
  const logout = dispatch(AuthActions.Logout);
  const isAuthenticated = store.selectSnapshot(AuthState.isAuthenticated);

  if (!isAuthenticated) {
    logout();
    router.navigate(['/auth/login']);
  }

  return isAuthenticated;
};

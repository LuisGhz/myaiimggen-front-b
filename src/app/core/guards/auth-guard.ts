import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '@store/auth/auth.state';

export const authGuard: CanActivateFn = (route, state) => {
  const store = inject(Store);
  const isAuthenticated = store.selectSnapshot(AuthState.isAuthenticated);

  return isAuthenticated;
};

export const authGuardChild: CanActivateChildFn = (childRoute, state) => {
  const store = inject(Store);
  const isAuthenticated = store.selectSnapshot(AuthState.isAuthenticated);
  return isAuthenticated;
};

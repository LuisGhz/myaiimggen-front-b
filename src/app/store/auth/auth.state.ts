import { Action, Selector, State, StateContext } from '@ngxs/store';
import { jwtDecode } from 'jwt-decode';
import { fromUnixTime } from 'date-fns';
import { AuthActions } from './auth.actions';
import { JWTPayload } from './models/jwt-payload.model';
import { inject } from '@angular/core';
import { AuthApi } from '@features/auth/services/authApi';

export interface AuthStateModel {
  jwt_token: string;
  refresh_token: string;
  expires_in: number;
  user: {
    id: string;
    username: string;
    email: string;
    avatarUrl: string;
    createdAt?: Date;
  };
}

@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    jwt_token: '',
    refresh_token: '',
    expires_in: 0,
    user: {
      id: '',
      username: '',
      email: '',
      avatarUrl: '',
    },
  },
})
export class AuthState {
  #authApi = inject(AuthApi);
  @Action(AuthActions.SuccessLogin)
  successLogin(ctx: StateContext<AuthStateModel>, { payload }: AuthActions.SuccessLogin) {
    const state = ctx.getState();
    ctx.setState({
      ...state,
      jwt_token: payload.jwt_token,
      refresh_token: payload.refresh_token,
      expires_in: payload.expires_in,
    });
  }

  @Action(AuthActions.SuccessRefresh)
  successRefresh(ctx: StateContext<AuthStateModel>, { payload }: AuthActions.SuccessRefresh) {
    const state = ctx.getState();
    ctx.setState({
      ...state,
      jwt_token: payload.accessToken,
      refresh_token: payload.refreshToken,
      expires_in: payload.expiresIn,
    });
  }

  @Action(AuthActions.Logout)
  async logout(ctx: StateContext<AuthStateModel>) {
    const state = ctx.getState();

    // Attempt to revoke the refresh token if it exists
    if (state.refresh_token) {
      try {
        await this.#authApi.logout(state.refresh_token);
      } catch (error) {
        // Log error but continue with logout even if revocation fails
        console.error('Failed to revoke refresh token:', error);
      }
    }

    // Clear the auth state
    ctx.setState({
      jwt_token: '',
      refresh_token: '',
      expires_in: 0,
      user: {
        id: '',
        username: '',
        email: '',
        avatarUrl: '',
      },
    });
  }

  @Action(AuthActions.SaveUserData)
  saveUserData(ctx: StateContext<AuthStateModel>, { payload }: AuthActions.SaveUserData) {
    const state = ctx.getState();
    ctx.patchState({
      user: {
        id: payload.id,
        username: payload.username,
        email: payload.email,
        avatarUrl: payload.avatarUrl,
        createdAt: payload.createdAt,
      },
    });
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    // If no JWT token and no refresh token, not authenticated
    if (!state.jwt_token && !state.refresh_token) return false;

    // Check if JWT token exists and is not expired
    if (state.jwt_token) {
      try {
        const { exp }: JWTPayload = jwtDecode(state.jwt_token);
        const expirationDate = fromUnixTime(exp);
        const currentTime = new Date();
        const isTokenExpired = expirationDate < currentTime;

        // If JWT is valid and not expired, user is authenticated
        if (!isTokenExpired) return true;
      } catch {
        // Invalid token format, continue to check refresh token
      }
    }

    // Check if refresh token exists and is not expired
    if (state.refresh_token && state.expires_in) {
      const isRefreshTokenExpired = new Date(state.expires_in) < new Date();
      return !isRefreshTokenExpired;
    }

    return false;
  }

  @Selector()
  static getJwtPayload(state: AuthStateModel) {
    if (!state.jwt_token) return null;
    const payload: JWTPayload = jwtDecode(state.jwt_token);
    return payload;
  }

  @Selector()
  static getRefreshToken(state: AuthStateModel) {
    if (!state.refresh_token) return null;
    return state.refresh_token;
  }

  @Selector()
  static getUserData(state: AuthStateModel) {
    return state.user;
  }

  @Selector()
  static getAuthState(state: AuthStateModel) {
    return state;
  }
}

import { Action, Selector, State, StateContext } from '@ngxs/store';
import { jwtDecode } from 'jwt-decode';
import { fromUnixTime } from 'date-fns';
import { AuthActions } from './auth.actions';
import { JWTPayload } from './models/jwt-payload.model';

export interface AuthStateModel {
  jwt_token: string;
  refresh_token: string;
  expires_in: number;
}

@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    jwt_token: '',
    refresh_token: '',
    expires_in: 0,
  },
})
export class AuthState {
  @Action(AuthActions.SuccessLogin)
  successLogin(ctx: StateContext<AuthStateModel>, { payload }: AuthActions.SuccessLogin) {
    ctx.setState({
      jwt_token: payload.jwt_token,
      refresh_token: payload.refresh_token,
      expires_in: payload.expires_in,
    });
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    if (!state.jwt_token) return false;

    const { exp, refresh_token, expires_in }: JWTPayload = jwtDecode(state.jwt_token);
    const expirationDate = fromUnixTime(exp);
    const currentTime = new Date();
    const isTokenExpired = expirationDate && expirationDate < currentTime;
    const isRefreshTokenExpired = expires_in && new Date(expires_in) < currentTime;
    return !!state.jwt_token && !isTokenExpired && !!refresh_token && !isRefreshTokenExpired;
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

  @Action(AuthActions.SuccessRefresh)
  successRefresh(ctx: StateContext<AuthStateModel>, { payload }: AuthActions.SuccessRefresh) {
    ctx.setState({
      jwt_token: payload.accessToken,
      refresh_token: payload.refreshToken,
      expires_in: payload.expiresIn,
    });
  }

  @Action(AuthActions.Logout)
  logout(ctx: StateContext<AuthStateModel>) {
    ctx.setState({
      jwt_token: '',
      refresh_token: '',
      expires_in: 0,
    });
  }
}

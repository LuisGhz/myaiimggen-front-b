import { Action, Selector, State, StateContext } from '@ngxs/store';
import { AuthActions } from './auth.actions';

export interface AuthStateModel {
  jwt_token: string;
  refresh_token: string;
  expires_in: string;
}

@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    jwt_token: '',
    refresh_token: '',
    expires_in: '',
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
    return !!state.jwt_token;
  }
}

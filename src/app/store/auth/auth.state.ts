import { Action, State, StateContext } from '@ngxs/store';
import { SuccessLogin } from './actions/success-token';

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
  @Action(SuccessLogin)
  successLogin(ctx: StateContext<AuthStateModel>, { payload }: SuccessLogin) {
    ctx.setState({
      jwt_token: payload.jwt_token,
      refresh_token: payload.refresh_token,
      expires_in: payload.expires_in,
    });
  }
}

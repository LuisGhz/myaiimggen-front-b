import { AuthRes } from '@features/auth/models/auth-res.model';

export namespace AuthActions {
  const AUTH_PREFIX = '[Auth]';

  interface SuccessLoginPayload {
    jwt_token: string;
    refresh_token: string;
    expires_in: string;
  }

  export class SuccessLogin {
    static readonly type = `${AUTH_PREFIX} Success Login`;
    constructor(public payload: SuccessLoginPayload) {}
  }

  export class SuccessRefresh {
    static readonly type = `${AUTH_PREFIX} Success Refresh`;
    constructor(public payload: AuthRes) {}
  }

  export class Logout {
    static readonly type = `${AUTH_PREFIX} Logout`;
  }
}

import { RefreshRes } from '@features/auth/models/refresh-res.model';

export namespace AuthActions {
  const AUTH_PREFIX = '[Auth]';

  interface SuccessLoginPayload {
    jwt_token: string;
    refresh_token: string;
    expires_in: number;
  }

  export class SuccessLogin {
    static readonly type = `${AUTH_PREFIX} Success Login`;
    constructor(public payload: SuccessLoginPayload) {}
  }

  export class SuccessRefresh {
    static readonly type = `${AUTH_PREFIX} Success Refresh`;
    constructor(public payload: RefreshRes) {}
  }

  export class Logout {
    static readonly type = `${AUTH_PREFIX} Logout`;
  }
}

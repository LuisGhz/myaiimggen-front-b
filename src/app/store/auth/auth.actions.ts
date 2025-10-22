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

  export class Logout {
    static readonly type = `${AUTH_PREFIX} Logout`;
  }
}

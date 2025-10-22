import { RefreshRes } from '@features/auth/models/refresh-res.model';
import { UserDataRes } from '@features/auth/models/user-data-res.model';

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

  export class SaveUserData {
    static readonly type = `${AUTH_PREFIX} Save User Data`;
    constructor(public payload: UserDataRes) {}
  }

  export class Logout {
    static readonly type = `${AUTH_PREFIX} Logout`;
  }
}

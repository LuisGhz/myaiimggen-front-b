interface SuccessLoginPayload {
  jwt_token: string;
  refresh_token: string;
  expires_in: string;
}

export class SuccessLogin {
  static readonly type = '[Auth] Success Login';
  constructor(public payload: SuccessLoginPayload) {}
}

export interface JWTPayload {
  jwt_token: string;
  refresh_token: string;
  expires_in: string;
  iat: number;
  exp: number;
}

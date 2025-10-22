export interface AuthRes {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: {
    id: string;
    username: string;
    email: string;
    avatarUrl: string;
  };
}

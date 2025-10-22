import { UserDataRes } from './user-data-res.model';

export interface RefreshRes {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: UserDataRes;
}

export interface AuthUser {
  username: string;
  displayName: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  expiresAt: number; // milliseconds since 1970, like Date.now()
}
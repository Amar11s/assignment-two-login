import { jwtDecode } from "jwt-decode";

export interface TokenPayload {
  username: string;
  role: string;
  exp: number;
}

export function decodeToken(token: string): TokenPayload {
  return jwtDecode<TokenPayload>(token);
}

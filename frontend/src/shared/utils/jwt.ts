import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  sub: string;
  role: string;
  exp: number;
}

export const decodeToken = (token: string): DecodedToken => {
  return jwtDecode(token);
};

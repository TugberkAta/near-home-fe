import { auth } from "@/constants/endpoints";
import http from "@/utils/http";

export interface Credentials {
  email: string;
  password: string;
}

const postLogin = (credentials: Credentials) =>
  http.post<{ accessToken: string }>(auth.login(), credentials);

export default postLogin;

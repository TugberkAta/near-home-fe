import { users } from "@/constants/endpoints";
import type { User } from "@/types/user";
import http from "@/utils/http";

export type UserDetails = Pick<User, "firstName" | "lastName" | "phoneNumber">;

/** Returns a new token that carries the updated details. */
const putUserDetails = (details: UserDetails) =>
  http.put<{ accessToken: string }>(users.putUserDetails(), details);

export default putUserDetails;

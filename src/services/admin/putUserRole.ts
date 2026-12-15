import { admin } from "@/constants/endpoints";
import type { UserRole } from "@/types/user";
import http from "@/utils/http";

const putUserRole = (userId: number, role: UserRole) =>
  http.put(admin.putUserRole(userId), { role });

export default putUserRole;

import { admin } from "@/constants/endpoints";
import type { UserStatus } from "@/services/admin/types";
import http from "@/utils/http";

const putUserStatus = (userId: number, status: UserStatus) =>
  http.put(admin.putUserStatus(userId), { status });

export default putUserStatus;

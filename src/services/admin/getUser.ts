import { admin } from "@/constants/endpoints";
import type { AdminUser, UserTotals } from "@/services/admin/types";
import http from "@/utils/http";

const getUser = (userId: number) =>
  http.get<{ user: AdminUser; totals: UserTotals }>(admin.getUser(userId));

export default getUser;

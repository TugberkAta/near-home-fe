import { admin } from "@/constants/endpoints";
import type { AdminUser, PageInfo } from "@/services/admin/types";
import http from "@/utils/http";

/** Empty filters match every user. */
const getUsers = (query: {
  page: number;
  search: string;
  role: string;
  status: string;
}) => http.get<{ users: AdminUser[] } & PageInfo>(admin.getUsers(), query);

export default getUsers;

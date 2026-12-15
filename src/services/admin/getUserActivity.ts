import { admin } from "@/constants/endpoints";
import type { PageInfo, UserEvent } from "@/services/admin/types";
import http from "@/utils/http";

/** What the user did, newest first. */
const getUserActivity = (userId: number, page: number) =>
  http.get<{ activity: UserEvent[] } & PageInfo>(
    admin.getUserActivity(userId),
    { page },
  );

export default getUserActivity;

import { notifications } from "@/constants/endpoints";
import type { NotificationList } from "@/services/notifications/types";
import http from "@/utils/http";

/** The signed-in user's notifications, newest first. */
const getNotifications = (query: { page: number; status?: string }) =>
  http.get<NotificationList>(notifications.getNotifications(), query);

export default getNotifications;

import { notifications } from "@/constants/endpoints";
import http from "@/utils/http";

/** Marks one notification as read, or all of them without an id. */
const putNotificationsRead = (notificationId?: number) =>
  http.put(
    notificationId === undefined
      ? notifications.putAllRead()
      : notifications.putRead(notificationId),
  );

export default putNotificationsRead;

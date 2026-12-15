import { createContext, useContext } from "react";
import type { Notification } from "@/services/notifications/types";

export interface NotificationsContextValue {
  /** The newest ones; null until they have loaded. */
  latest: Notification[] | null;
  unreadCount: number;
  hasError: boolean;
  /** Marks one notification as read, or all of them without an id. */
  markRead: (notificationId?: number) => Promise<void>;
}

export const NotificationsContext =
  createContext<NotificationsContextValue | null>(null);

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationsProvider");
  }
  return context;
}

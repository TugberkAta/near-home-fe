import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/contexts/auth-hooks";
import {
  NotificationsContext,
  type NotificationsContextValue,
} from "@/contexts/notifications-hooks";
import getNotifications from "@/services/notifications/getNotifications";
import putNotificationsRead from "@/services/notifications/putNotificationsRead";
import type { NotificationList } from "@/services/notifications/types";

const REFRESH_INTERVAL = 60_000;

interface LoadedState {
  /** Whose notifications these are, so the next user never sees them. */
  userId: number;
  list: NotificationList | null;
  hasError: boolean;
}

/** Keeps the bell up to date: every minute, and on returning to the tab. */
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user, withSession } = useAuth();
  const userId = user?.userId;
  const [state, setState] = useState<LoadedState | null>(null);
  // only the newest request may change the state
  const latestRequest = useRef(0);

  const load = useCallback(async () => {
    if (userId === undefined) return;
    latestRequest.current += 1;
    const request = latestRequest.current;
    const settle = (next: (current: LoadedState | null) => LoadedState) => {
      if (request === latestRequest.current) setState(next);
    };
    try {
      const list = await withSession(() => getNotifications({ page: 1 }));
      settle(() => ({ userId, list, hasError: false }));
    } catch {
      settle((current) => ({
        userId,
        list: current?.userId === userId ? current.list : null,
        hasError: true,
      }));
    }
  }, [userId, withSession]);

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") void load();
    };
    void load();
    const timer = setInterval(refresh, REFRESH_INTERVAL);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [load]);

  const markRead = useCallback(
    async (notificationId?: number) => {
      try {
        await withSession(() => putNotificationsRead(notificationId));
      } catch {
        // reloading shows what is still unread
      }
      await load();
    },
    [load, withSession],
  );

  const value = useMemo<NotificationsContextValue>(() => {
    const current = state?.userId === userId ? state : null;
    return {
      latest: current?.list?.notifications ?? null,
      unreadCount: current?.list?.unreadCount ?? 0,
      hasError: current?.hasError ?? false,
      markRead,
    };
  }, [state, userId, markRead]);

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

import { cn } from "@heroui/react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/auth-hooks";
import { useNotifications } from "@/contexts/notifications-hooks";
import type { Notification } from "@/services/notifications/types";
import { notificationDisplay } from "@/utils/notification-display";

/** Opens the page the notification is about, and marks it as read. */
export function NotificationRow({
  notification,
  onOpen,
}: {
  notification: Notification;
  onOpen?: () => void;
}) {
  const { user } = useAuth();
  const { markRead } = useNotifications();
  const { title, icon: Icon, path, details, timeAgo } = notificationDisplay(
    notification,
    user,
  );
  const isUnread = !notification.readAt;

  return (
    <Link
      to={path}
      onClick={() => {
        if (isUnread) void markRead(notification.notificationId);
        onOpen?.();
      }}
      className={cn(
        "flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-tile",
        isUnread && "bg-unread",
      )}
    >
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-tile text-tile-foreground"
      >
        <Icon className="size-[18px]" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="mt-0.5 flex text-[13px] text-muted">
          <span className="truncate">{details}</span>
          <span className="shrink-0 whitespace-pre"> · {timeAgo}</span>
        </span>
      </span>
      {isUnread ? (
        <span className="size-2 shrink-0 rounded-full bg-brand">
          <span className="sr-only">Unread</span>
        </span>
      ) : null}
    </Link>
  );
}

import { Popover } from "@heroui/react";
import { ArrowRight, Bell } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { NotificationRow } from "@/components/notification-row";
import { useNotifications } from "@/contexts/notifications-hooks";
import { paths } from "@/utils/paths";

const PREVIEW_SIZE = 5;

export function NotificationsMenu({ className }: { className: string }) {
  const { latest, unreadCount, hasError, markRead } = useNotifications();
  const [isOpen, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Popover isOpen={isOpen} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        className={`relative cursor-pointer ${className}`}
      >
        <Bell className="size-5" />
        {unreadCount > 0 ? (
          <span
            aria-hidden
            className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        ) : null}
      </Popover.Trigger>

      <Popover.Content
        placement="bottom end"
        offset={8}
        className="w-[22.5rem] max-w-[calc(100vw-1rem)] overflow-hidden rounded-2xl border border-border p-0 shadow-lg"
      >
        <Popover.Dialog className="p-0 outline-none">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5">
            <Popover.Heading className="text-xs font-semibold tracking-[0.1em] uppercase">
              Notifications
            </Popover.Heading>
            <button
              type="button"
              onClick={() => void markRead()}
              disabled={unreadCount === 0}
              className="cursor-pointer text-xs font-medium text-link hover:underline disabled:cursor-default disabled:no-underline disabled:opacity-40"
            >
              Mark all as read
            </button>
          </div>

          {latest && latest.length > 0 ? (
            <div className="divide-y divide-border">
              {latest.slice(0, PREVIEW_SIZE).map((notification) => (
                <NotificationRow
                  key={notification.notificationId}
                  notification={notification}
                  onOpen={close}
                />
              ))}
            </div>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              {latest
                ? "No notifications yet."
                : hasError
                  ? "Notifications couldn't be loaded."
                  : "Loading…"}
            </p>
          )}

          <div className="border-t border-border px-4 py-3.5 text-center">
            <Link
              to={paths.settings.notifications}
              onClick={close}
              className="inline-flex items-center gap-1 text-sm font-medium text-link hover:underline"
            >
              See all notifications
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}

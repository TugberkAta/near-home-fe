import { Button } from "@heroui/react";
import { LoadState } from "@/components/load-state";
import { NotificationRow } from "@/components/notification-row";
import { Page } from "@/components/page";
import { Pagination } from "@/components/pagination";
import { StatusFilter } from "@/components/status-filter";
import { useNotifications } from "@/contexts/notifications-hooks";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getNotifications from "@/services/notifications/getNotifications";
import type { Notification } from "@/services/notifications/types";
import { daysAgo } from "@/utils/format-date";

function NotificationGroup({
  title,
  notifications,
}: {
  title: string;
  notifications: Notification[];
}) {
  if (notifications.length === 0) return null;

  return (
    <section className="flex flex-col gap-2.5">
      <h2 className="px-1 text-xs font-medium tracking-[0.08em] text-muted uppercase">
        {title}
      </h2>
      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
        {notifications.map((notification) => (
          <NotificationRow
            key={notification.notificationId}
            notification={notification}
          />
        ))}
      </div>
    </section>
  );
}

export function NotificationsPage() {
  const { latest, unreadCount, markRead } = useNotifications();
  const filters = useTableFilters();
  const status = filters.get("status");
  // loads again when the bell finds something new or marks something as read
  const state = useApiData(
    `${filters.key}:${unreadCount}:${latest?.[0]?.notificationId}`,
    () => getNotifications({ page: filters.page, status }),
  );

  return (
    <Page
      title="Notifications"
      description="Updates about your quotes, bookings and listings."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusFilter
          label="Read or unread"
          options={{
            all: "All",
            unread: unreadCount > 0 ? `Unread (${unreadCount})` : "Unread",
            read: "Read",
          }}
          value={status || "all"}
          onChange={(id) => filters.update("status", id === "all" ? "" : id)}
        />
        <Button
          size="sm"
          variant="outline"
          isDisabled={unreadCount === 0}
          onPress={() => void markRead()}
        >
          Mark all as read
        </Button>
      </div>

      <LoadState state={state}>
        {({ notifications, total, pageSize }) =>
          notifications.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">
              {status ? `No ${status} notifications.` : "No notifications yet."}
            </p>
          ) : (
            <>
              <NotificationGroup
                title="Today"
                notifications={notifications.filter(
                  ({ createdAt }) => daysAgo(createdAt) < 1,
                )}
              />
              <NotificationGroup
                title="Earlier"
                notifications={notifications.filter(
                  ({ createdAt }) => daysAgo(createdAt) >= 1,
                )}
              />
              <Pagination
                page={filters.page}
                total={total}
                pageSize={pageSize}
                onPageChange={(page) => filters.update("page", String(page))}
              />
            </>
          )
        }
      </LoadState>
    </Page>
  );
}

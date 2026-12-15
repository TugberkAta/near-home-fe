export type NotificationType =
  | "quote_requested"
  | "quote_accepted"
  | "quote_declined"
  | "booking_cancelled"
  | "booking_completed"
  | "review_received"
  | "listing_reported"
  | "listing_unpublished"
  | "listing_republished";

export interface Notification {
  notificationId: number;
  type: NotificationType;
  listingTitle: string;
  /** Empty when a moderator did it. */
  actorName: string;
  readAt: string | null;
  createdAt: string;
}

export interface NotificationList {
  notifications: Notification[];
  /** Matches the filter; unreadCount never does. */
  total: number;
  unreadCount: number;
  pageSize: number;
}

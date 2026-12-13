import {
  CalendarCheck,
  CalendarX,
  CircleCheck,
  CircleX,
  Eye,
  EyeOff,
  Flag,
  MessageSquareText,
  Star,
  type LucideIcon,
} from "lucide-react";
import type { Notification, NotificationType } from "@/services/notifications/types";
import type { User } from "@/types/user";
import { formatTimeAgo } from "@/utils/format-date";
import { paths } from "@/utils/paths";

const DISPLAY: Record<
  NotificationType,
  { title: string; icon: LucideIcon; path: string }
> = {
  quote_requested: {
    title: "New quote request",
    icon: MessageSquareText,
    path: paths.provider.quoteRequests,
  },
  quote_accepted: {
    title: "Quote accepted, visit booked",
    icon: CircleCheck,
    path: paths.bookings,
  },
  quote_declined: {
    title: "Quote request declined",
    icon: CircleX,
    path: paths.quotes,
  },
  booking_cancelled: {
    title: "Booking cancelled",
    icon: CalendarX,
    path: paths.bookings,
  },
  booking_completed: {
    title: "Visit completed, leave a review",
    icon: CalendarCheck,
    path: paths.reviews,
  },
  review_received: {
    title: "New review",
    icon: Star,
    path: paths.provider.publicProfile,
  },
  listing_reported: {
    title: "Listing reported",
    icon: Flag,
    path: paths.admin.reports,
  },
  listing_unpublished: {
    title: "Listing unpublished by a moderator",
    icon: EyeOff,
    path: paths.provider.listings,
  },
  listing_republished: {
    title: "Listing published again",
    icon: Eye,
    path: paths.provider.listings,
  },
};

export function notificationDisplay(
  { type, listingTitle, actorName, createdAt }: Notification,
  user: User | null,
) {
  const display = DISPLAY[type];
  // both sides can cancel, and providers see bookings in their schedule
  const isProviderBooking =
    type === "booking_cancelled" && user?.userType === "provider";
  return {
    ...display,
    path: isProviderBooking ? paths.provider.schedule : display.path,
    details: [listingTitle, actorName].filter(Boolean).join(" · "),
    timeAgo: formatTimeAgo(createdAt),
  };
}

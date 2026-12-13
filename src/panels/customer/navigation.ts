import { CalendarCheck, Home, MessageSquareQuote, Search, Star } from "lucide-react";
import type { NavSection } from "@/panels/types";
import { paths } from "@/utils/paths";

/** Open to everyone, signed in or not. */
export const publicSidebarNavigation: NavSection[] = [
  {
    id: "discover",
    title: "Discover",
    items: [
      { title: "Home", url: paths.home, icon: Home, exact: true },
      { title: "Find services", url: paths.services, icon: Search },
    ],
  },
];

export const customerSidebarNavigation: NavSection[] = [
  ...publicSidebarNavigation,
  {
    id: "activity",
    title: "My activity",
    items: [
      { title: "Quotes", url: paths.quotes, icon: MessageSquareQuote },
      { title: "Bookings", url: paths.bookings, icon: CalendarCheck },
      { title: "Reviews", url: paths.reviews, icon: Star },
    ],
  },
];

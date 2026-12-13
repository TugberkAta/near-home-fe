import {
  CalendarDays,
  Clock,
  IdCard,
  LayoutDashboard,
  MessageSquareQuote,
  Wrench,
} from "lucide-react";
import type { NavSection } from "@/panels/types";
import { paths } from "@/utils/paths";

export const providerSidebarNavigation: NavSection[] = [
  {
    id: "work",
    title: "Work",
    items: [
      {
        title: "Dashboard",
        url: paths.provider.index,
        icon: LayoutDashboard,
        exact: true,
      },
      {
        title: "Quote requests",
        url: paths.provider.quoteRequests,
        icon: MessageSquareQuote,
      },
      { title: "Schedule", url: paths.provider.schedule, icon: CalendarDays },
    ],
  },
  {
    id: "business",
    title: "My business",
    items: [
      { title: "Listings", url: paths.provider.listings, icon: Wrench },
      { title: "Working hours", url: paths.provider.workingHours, icon: Clock },
      {
        title: "Public profile",
        url: paths.provider.publicProfile,
        icon: IdCard,
      },
    ],
  },
];

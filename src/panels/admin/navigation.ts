import {
  ChartNoAxesColumn,
  Flag,
  List,
  SlidersHorizontal,
  Users,
  Wrench,
} from "lucide-react";
import type { NavSection } from "@/panels/types";
import { paths } from "@/utils/paths";

/** `/admin` opens the first item the user may see. */
export const adminSidebarNavigation: NavSection[] = [
  {
    id: "site",
    title: "Site",
    items: [
      {
        title: "Overview",
        url: paths.admin.overview,
        icon: ChartNoAxesColumn,
        requires: "super_admin",
      },
    ],
  },
  {
    id: "moderation",
    title: "Moderation",
    items: [
      { title: "Reported listings", url: paths.admin.reports, icon: Flag },
      { title: "All listings", url: paths.admin.listings, icon: List },
    ],
  },
  {
    id: "management",
    title: "Management",
    items: [
      {
        title: "Users",
        url: paths.admin.users,
        icon: Users,
        requires: "super_admin",
      },
      { title: "Providers", url: paths.admin.providers, icon: Wrench },
      {
        title: "Configuration",
        url: paths.admin.configuration,
        icon: SlidersHorizontal,
      },
    ],
  },
];

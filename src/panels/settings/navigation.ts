import { ArrowLeft, Bell, UserRound } from "lucide-react";
import type { NavSection } from "@/panels/types";
import type { User } from "@/types/user";
import { paths } from "@/utils/paths";
import { portalPathForUser } from "@/utils/user-display";

export function settingsSidebarNavigation(user: User | null): NavSection[] {
  return [
    {
      id: "back",
      items: [
        {
          title: user?.userType === "provider" ? "Back to panel" : "Back to services",
          // always the main screen, also for admins
          url: portalPathForUser(user),
          icon: ArrowLeft,
          exact: true,
        },
      ],
    },
    {
      id: "settings",
      title: "Settings",
      items: [
        {
          title: "Profile",
          url: paths.settings.index,
          icon: UserRound,
          exact: true,
        },
        {
          title: "Notifications",
          url: paths.settings.notifications,
          icon: Bell,
        },
      ],
    },
  ];
}

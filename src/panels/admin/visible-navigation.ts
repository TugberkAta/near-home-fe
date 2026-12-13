import { adminSidebarNavigation } from "@/panels/admin/navigation";
import type { NavSection } from "@/panels/types";
import type { User } from "@/types/user";
import { paths } from "@/utils/paths";

/** The console sections and items this user may open. */
export function visibleAdminNavigation(user: User | null): NavSection[] {
  return adminSidebarNavigation
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => !item.requires || item.requires === user?.userType,
      ),
    }))
    .filter((section) => section.items.length > 0);
}

export function adminHomePath(user: User | null) {
  return visibleAdminNavigation(user)[0]?.items[0]?.url ?? paths.services;
}

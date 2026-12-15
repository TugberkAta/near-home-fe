import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/types/user";

export type Panel = "customer" | "provider" | "admin" | "settings";

export interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  /** Match only this path, not nested routes */
  exact?: boolean;
  /** Show the item to this role only */
  requires?: UserRole;
}

export interface NavSection {
  id: string;
  title?: string;
  items: NavItem[];
}

import { cn } from "@heroui/react";
import { NavLink } from "react-router-dom";
import { ProfileMenu } from "@/components/profile-menu";
import { useAuth } from "@/contexts/auth-hooks";
import type { NavItem, NavSection } from "@/panels/types";

interface AppSidebarProps {
  navigation: NavSection[];
  collapsed?: boolean;
  onNavigate?: () => void;
}

function SidebarLink({
  item,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <NavLink
      to={item.url}
      end={item.exact}
      onClick={onNavigate}
      title={collapsed ? item.title : undefined}
      aria-label={collapsed ? item.title : undefined}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
          collapsed && "justify-center px-0",
          isActive
            ? "text-white"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-white",
        )
      }
    >
      <item.icon className="size-[18px] shrink-0 group-aria-[current=page]:text-brand" />
      {collapsed ? null : <span className="truncate">{item.title}</span>}
    </NavLink>
  );
}

export function AppSidebar({
  navigation,
  collapsed = false,
  onNavigate,
}: AppSidebarProps) {
  const { user } = useAuth();

  return (
    <aside className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <nav
        aria-label="Main"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-5"
      >
        {navigation.map((section, index) => (
          <div
            key={section.id}
            className={cn(
              "flex flex-col gap-1",
              index > 0 && "mt-5 border-t border-sidebar-border pt-5",
            )}
          >
            {section.title && !collapsed ? (
              <p className="mb-1 px-3 text-xs font-medium text-sidebar-foreground/60">
                {section.title}
              </p>
            ) : null}
            {section.items.map((item) => (
              <SidebarLink
                key={item.url}
                item={item}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>

      {user ? (
        <div className="p-3">
          <ProfileMenu
            user={user}
            variant={collapsed ? "avatar" : "card"}
            placement="top start"
            onNavigate={onNavigate}
          />
        </div>
      ) : null}
    </aside>
  );
}

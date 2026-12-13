import { Dropdown, Separator, cn } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/auth-hooks";
import type { User } from "@/types/user";
import { paths } from "@/utils/paths";
import {
  userDisplayName,
  userInitials,
  userRoleLabel,
} from "@/utils/user-display";

interface ProfileMenuProps {
  user: User;
  variant: "avatar" | "card";
  placement?: "bottom end" | "top start";
  onNavigate?: () => void;
}

export function ProfileMenu({
  user,
  variant,
  placement = "bottom end",
  onNavigate,
}: ProfileMenuProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const goTo = (path: string) => {
    onNavigate?.();
    navigate(path);
  };

  const avatar = (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-avatar text-xs font-semibold text-sidebar">
      {userInitials(user)}
    </span>
  );

  return (
    <Dropdown>
      <Dropdown.Trigger
        aria-label="Account menu"
        className={cn(
          "rounded-full",
          variant === "card" &&
            "flex w-full items-center gap-3 rounded-lg bg-sidebar-card p-3 text-left transition-colors hover:bg-sidebar-card-hover",
        )}
      >
        {avatar}
        {variant === "card" ? (
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-sidebar-foreground">
              {userDisplayName(user)}
            </span>
            <span className="block truncate text-xs text-sidebar-foreground/65">
              {userRoleLabel(user)}
            </span>
          </span>
        ) : null}
      </Dropdown.Trigger>

      <Dropdown.Popover placement={placement} className="w-64 p-0">
        <div className="px-4 py-3">
          <p className="truncate text-sm font-medium">{userDisplayName(user)}</p>
          <p className="truncate text-sm text-muted">{user.email}</p>
        </div>
        <Separator />
        <Dropdown.Menu aria-label="Account" className="p-1">
          <Dropdown.Item
            id="profile"
            textValue="Profile"
            onAction={() => goTo(paths.settings.index)}
          >
            Profile
          </Dropdown.Item>
          <Dropdown.Item
            id="notifications"
            textValue="Notifications"
            onAction={() => goTo(paths.settings.notifications)}
          >
            Notifications
          </Dropdown.Item>
          <Dropdown.Item
            id="sign-out"
            textValue="Sign out"
            onAction={() => {
              logout();
              goTo(paths.signIn);
            }}
          >
            Sign out
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}

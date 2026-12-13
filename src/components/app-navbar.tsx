import { ArrowLeft, Bell, Menu, PanelLeft, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { ProfileMenu } from "@/components/profile-menu";
import { ServiceSearch } from "@/components/service-search";
import { useAppLayout } from "@/contexts/app-layout-hooks";
import { useAuth } from "@/contexts/auth-hooks";
import type { Panel } from "@/panels/types";
import { paths } from "@/utils/paths";
import { portalPathForUser, usesAdminPanel } from "@/utils/user-display";

const panelLinkClassName =
  "flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-white";

const iconButtonClassName =
  "flex size-9 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-white";

export function AppNavbar({ panel }: { panel: Panel }) {
  const { user } = useAuth();
  const { isSidebarCollapsed, toggleSidebar, setMobileSidebarOpen } =
    useAppLayout();

  const isAdmin = usesAdminPanel(user);
  // Settings is shared by all roles, so it keeps the look of the user's panel.
  const isConsole = panel === "admin" || (panel === "settings" && isAdmin);
  const isProviderPanel =
    panel === "provider" ||
    (panel === "settings" && user?.userType === "provider");
  const panelLabel = isConsole
    ? "Admin console"
    : isProviderPanel
      ? "Provider"
      : undefined;

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b-2 border-sidebar-accent bg-navbar px-4 text-white">
      <button
        type="button"
        className={`${iconButtonClassName} md:hidden`}
        aria-label="Open navigation"
        onClick={() => setMobileSidebarOpen(true)}
      >
        <Menu className="size-5" />
      </button>
      <button
        type="button"
        className={`${iconButtonClassName} hidden md:flex`}
        aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!isSidebarCollapsed}
        onClick={toggleSidebar}
      >
        <PanelLeft className="size-5" />
      </button>

      <Link
        to={isConsole ? paths.admin.index : portalPathForUser(user)}
        className="flex shrink-0 items-center gap-2.5"
      >
        <img src="/favicon.svg" alt="" className="size-8" />
        <span className="text-lg font-semibold tracking-tight">NearHome</span>
        {panelLabel ? (
          <span className="hidden rounded-md bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground sm:inline">
            {panelLabel}
          </span>
        ) : null}
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <ServiceSearch variant="navbar" className="hidden lg:flex" />

        {user ? (
          <>
            <Link
              to={paths.settings.notifications}
              className={iconButtonClassName}
              aria-label="Notifications"
            >
              <Bell className="size-5" />
            </Link>
            {isConsole ? (
              <Link
                to={paths.services}
                aria-label="Back to portal"
                className={panelLinkClassName}
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">Back to portal</span>
              </Link>
            ) : isAdmin ? (
              <Link
                to={paths.admin.index}
                title="Admin console"
                aria-label="Admin console"
                className={iconButtonClassName}
              >
                <ShieldCheck className="size-5 text-brand" />
              </Link>
            ) : panel === "customer" && user.userType === "provider" ? (
              <Link
                to={paths.provider.index}
                aria-label="Back to panel"
                className={panelLinkClassName}
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">Back to panel</span>
              </Link>
            ) : null}
            <ProfileMenu user={user} variant="avatar" />
          </>
        ) : (
          <Link
            to={paths.signIn}
            className="flex h-9 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

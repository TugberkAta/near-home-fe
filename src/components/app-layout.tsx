import { Drawer, cn } from "@heroui/react";
import { Outlet } from "react-router-dom";
import { AppNavbar } from "@/components/app-navbar";
import { AppSidebar } from "@/components/app-sidebar";
import { AppLayoutProvider } from "@/contexts/app-layout-context";
import { useAppLayout } from "@/contexts/app-layout-hooks";
import type { NavSection, Panel } from "@/panels/types";

interface AppLayoutProps {
  panel: Panel;
  navigation: NavSection[];
}

function AppLayoutShell({ panel, navigation }: AppLayoutProps) {
  const { isSidebarCollapsed, isMobileSidebarOpen, setMobileSidebarOpen } =
    useAppLayout();

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-background text-foreground">
      <AppNavbar panel={panel} />

      <div className="flex min-h-0 flex-1">
        <div
          className={cn(
            "hidden shrink-0 transition-[width] duration-200 motion-reduce:transition-none md:block",
            isSidebarCollapsed
              ? "w-(--sidebar-width-collapsed)"
              : "w-(--sidebar-width)",
          )}
        >
          <AppSidebar navigation={navigation} collapsed={isSidebarCollapsed} />
        </div>

        <main className="min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      <Drawer.Backdrop
        isOpen={isMobileSidebarOpen}
        onOpenChange={setMobileSidebarOpen}
      >
        <Drawer.Content placement="left">
          <Drawer.Dialog
            aria-label="Navigation"
            className="w-(--sidebar-width) max-w-[85vw] bg-sidebar p-0"
          >
            <Drawer.Body className="h-full p-0">
              <AppSidebar
                navigation={navigation}
                onNavigate={() => setMobileSidebarOpen(false)}
              />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
  );
}

export function AppLayout(props: AppLayoutProps) {
  return (
    <AppLayoutProvider>
      <AppLayoutShell {...props} />
    </AppLayoutProvider>
  );
}

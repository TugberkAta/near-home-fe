import { AppLayout } from "@/components/app-layout";
import { useAuth } from "@/contexts/auth-hooks";
import { settingsSidebarNavigation } from "@/panels/settings/navigation";

export function SettingsLayout() {
  const { user } = useAuth();

  return (
    <AppLayout panel="settings" navigation={settingsSidebarNavigation(user)} />
  );
}

import { AppLayout } from "@/components/app-layout";
import { useAuth } from "@/contexts/auth-hooks";
import { visibleAdminNavigation } from "@/panels/admin/visible-navigation";

/** The admin console, shared by admins and super admins. */
export function AdminLayout() {
  const { user } = useAuth();

  return <AppLayout panel="admin" navigation={visibleAdminNavigation(user)} />;
}

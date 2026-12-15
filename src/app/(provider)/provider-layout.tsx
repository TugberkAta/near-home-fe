import { AppLayout } from "@/components/app-layout";
import { providerSidebarNavigation } from "@/panels/provider/navigation";

export function ProviderLayout() {
  return <AppLayout panel="provider" navigation={providerSidebarNavigation} />;
}

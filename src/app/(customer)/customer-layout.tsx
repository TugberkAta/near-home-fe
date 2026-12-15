import { AppLayout } from "@/components/app-layout";
import { useAuth } from "@/contexts/auth-hooks";
import {
  customerSidebarNavigation,
  publicSidebarNavigation,
} from "@/panels/customer/navigation";

/** Public pages plus the customer's own; guests only see the public links. */
export function CustomerLayout() {
  const { user } = useAuth();

  return (
    <AppLayout
      panel="customer"
      navigation={
        user?.userType === "customer"
          ? customerSidebarNavigation
          : publicSidebarNavigation
      }
    />
  );
}

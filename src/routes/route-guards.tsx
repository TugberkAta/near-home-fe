import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/auth-hooks";
import { adminHomePath } from "@/panels/admin/visible-navigation";
import type { UserRole } from "@/types/user";
import { paths } from "@/utils/paths";
import { homePathForUser } from "@/utils/user-display";

/**
 * Keeps guests and other roles out of a page. This only shapes the UI; the API
 * must enforce the same roles.
 */
export function RequireAuth({
  roles,
  children,
}: {
  roles?: UserRole[];
  children: ReactNode;
}) {
  const { user } = useAuth();

  if (!user) return <Navigate to={paths.signIn} replace />;
  if (roles && !roles.includes(user.userType)) {
    return <Navigate to={homePathForUser(user)} replace />;
  }
  return <>{children}</>;
}

export function GuestOnly({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  // set by pages that send a guest to sign in and want them back
  const returnPath: string | undefined = useLocation().state?.from;

  return user ? (
    <Navigate to={returnPath ?? homePathForUser(user)} replace />
  ) : (
    <>{children}</>
  );
}

export function AdminHomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={adminHomePath(user)} replace />;
}

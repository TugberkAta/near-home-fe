import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { AdminLayout } from "@/app/(admin)/admin-layout";
import { ConfigurationPage } from "@/app/(admin)/configuration/configuration-page";
import { AdminListingsPage } from "@/app/(admin)/listings/listings-page";
import { OverviewPage } from "@/app/(admin)/overview/overview-page";
import { ProvidersPage } from "@/app/(admin)/providers/providers-page";
import { UserPage } from "@/app/(admin)/users/user-page";
import { UsersPage } from "@/app/(admin)/users/users-page";
import { ReportsPage } from "@/app/(admin)/reports/reports-page";
import { SignInPage } from "@/app/(auth)/sign-in/sign-in-page";
import { BookingsPage } from "@/app/(customer)/bookings/bookings-page";
import { CustomerLayout } from "@/app/(customer)/customer-layout";
import { ProviderProfilePage } from "@/app/(customer)/provider-profile/provider-profile-page";
import { QuotesPage } from "@/app/(customer)/quotes/quotes-page";
import { ReviewsPage } from "@/app/(customer)/reviews/reviews-page";
import { ServicePage } from "@/app/(customer)/services/service-page";
import { ServicesPage } from "@/app/(customer)/services/services-page";
import { ProviderDashboardPage } from "@/app/(provider)/dashboard/dashboard-page";
import { ProviderListingsPage } from "@/app/(provider)/listings/listings-page";
import { ProviderLayout } from "@/app/(provider)/provider-layout";
import { PublicProfilePage } from "@/app/(provider)/public-profile/public-profile-page";
import { QuoteRequestsPage } from "@/app/(provider)/quote-requests/quote-requests-page";
import { SchedulePage } from "@/app/(provider)/schedule/schedule-page";
import { WorkingHoursPage } from "@/app/(provider)/working-hours/working-hours-page";
import { NotificationsPage } from "@/app/(settings)/notifications/notifications-page";
import { ProfilePage } from "@/app/(settings)/profile/profile-page";
import { SettingsLayout } from "@/app/(settings)/settings-layout";
import { AdminHomeRedirect, GuestOnly, RequireAuth } from "@/routes/route-guards";
import { paths } from "@/utils/paths";

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path={paths.signIn}
        element={
          <GuestOnly>
            <SignInPage />
          </GuestOnly>
        }
      />

      <Route element={<CustomerLayout />}>
        {/* Public: the SRS asks for sign-in only before booking or managing */}
        <Route path={paths.services} element={<ServicesPage />} />
        <Route path={paths.service(":listingId")} element={<ServicePage />} />
        <Route
          path={paths.providerProfile(":providerId")}
          element={<ProviderProfilePage />}
        />

        <Route
          element={
            <RequireAuth roles={["customer"]}>
              <Outlet />
            </RequireAuth>
          }
        >
          <Route path={paths.quotes} element={<QuotesPage />} />
          <Route path={paths.bookings} element={<BookingsPage />} />
          <Route path={paths.reviews} element={<ReviewsPage />} />
        </Route>
      </Route>

      <Route
        element={
          <RequireAuth roles={["provider"]}>
            <ProviderLayout />
          </RequireAuth>
        }
      >
        <Route path={paths.provider.index} element={<ProviderDashboardPage />} />
        <Route path={paths.provider.quoteRequests} element={<QuoteRequestsPage />} />
        <Route path={paths.provider.schedule} element={<SchedulePage />} />
        <Route path={paths.provider.listings} element={<ProviderListingsPage />} />
        <Route path={paths.provider.workingHours} element={<WorkingHoursPage />} />
        <Route path={paths.provider.publicProfile} element={<PublicProfilePage />} />
      </Route>

      <Route
        element={
          <RequireAuth roles={["admin", "super_admin"]}>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route
          path={paths.admin.index}
          element={<AdminHomeRedirect />}
        />
        <Route path={paths.admin.reports} element={<ReportsPage />} />
        <Route path={paths.admin.listings} element={<AdminListingsPage />} />
        <Route path={paths.admin.providers} element={<ProvidersPage />} />
        <Route path={paths.admin.configuration} element={<ConfigurationPage />} />

        <Route
          element={
            <RequireAuth roles={["super_admin"]}>
              <Outlet />
            </RequireAuth>
          }
        >
          <Route path={paths.admin.overview} element={<OverviewPage />} />
          <Route path={paths.admin.users} element={<UsersPage />} />
          <Route path={paths.admin.user(":userId")} element={<UserPage />} />
        </Route>
      </Route>

      <Route
        element={
          <RequireAuth>
            <SettingsLayout />
          </RequireAuth>
        }
      >
        <Route path={paths.settings.index} element={<ProfilePage />} />
        <Route path={paths.settings.notifications} element={<NotificationsPage />} />
      </Route>

      <Route path="*" element={<Navigate to={paths.services} replace />} />
    </Routes>
  );
}

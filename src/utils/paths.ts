export const paths = {
  services: "/services",
  service: (listingId: number | string) => `/services/${listingId}`,
  providerProfile: (providerId: number | string) => `/providers/${providerId}`,
  quotes: "/quotes",
  bookings: "/bookings",
  reviews: "/reviews",
  signIn: "/sign-in",
  provider: {
    index: "/provider",
    quoteRequests: "/provider/quote-requests",
    schedule: "/provider/schedule",
    listings: "/provider/listings",
    workingHours: "/provider/working-hours",
    publicProfile: "/provider/public-profile",
  },
  admin: {
    index: "/admin",
    overview: "/admin/overview",
    users: "/admin/users",
    user: (userId: number | string) => `/admin/users/${userId}`,
    reports: "/admin/reports",
    listings: "/admin/listings",
  },
  settings: {
    index: "/settings",
    notifications: "/settings/notifications",
  },
};

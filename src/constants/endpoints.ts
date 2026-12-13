export const auth = {
  login: () => "/login",
};

export const admin = {
  getStats: () => "/admin/stats",
  getUsers: () => "/admin/users",
  getUser: (userId: number) => `/admin/users/${userId}`,
  getUserActivity: (userId: number) => `/admin/users/${userId}/activity`,
  putUserRole: (userId: number) => `/admin/users/${userId}/role`,
  putUserStatus: (userId: number) => `/admin/users/${userId}/status`,
  getListings: () => "/admin/listings",
  putListingStatus: (listingId: number) => `/admin/listings/${listingId}/status`,
  getReports: () => "/admin/reports",
  putReportDismissal: (reportId: number) =>
    `/admin/reports/${reportId}/dismissal`,
};

export const listings = {
  getListings: () => "/listings",
  getListing: (listingId: number) => `/listings/${listingId}`,
  postQuote: (listingId: number) => `/listings/${listingId}/quotes`,
  postReport: (listingId: number) => `/listings/${listingId}/reports`,
};

export const providers = {
  getProvider: (providerId: number) => `/providers/${providerId}`,
};

export const provider = {
  listings: () => "/provider/listings",
  listing: (listingId: number) => `/provider/listings/${listingId}`,
  putListingPause: (listingId: number) =>
    `/provider/listings/${listingId}/pause`,
  workingHours: () => "/provider/working-hours",
  putBio: () => "/provider/bio",
};

export const quotes = {
  getQuotes: () => "/quotes",
  putAcceptance: (quoteId: number) => `/quotes/${quoteId}/acceptance`,
  putDecline: (quoteId: number) => `/quotes/${quoteId}/decline`,
};

export const bookings = {
  getBookings: () => "/bookings",
  putStatus: (bookingId: number) => `/bookings/${bookingId}/status`,
  postReview: (bookingId: number) => `/bookings/${bookingId}/review`,
};

export const notifications = {
  getNotifications: () => "/notifications",
  putAllRead: () => "/notifications/read",
  putRead: (notificationId: number) => `/notifications/${notificationId}/read`,
};

export const users = {
  putUserDetails: () => "/edit/user",
};

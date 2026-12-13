export const auth = {
  login: () => "/login",
};

export const admin = {
  getStats: () => "/admin/stats",
  getUsers: () => "/admin/users",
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

export const users = {
  putUserDetails: () => "/edit/user",
};

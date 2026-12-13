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

export const users = {
  putUserDetails: () => "/edit/user",
};

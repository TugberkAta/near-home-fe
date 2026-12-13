import type { UserRole } from "@/types/user";

export type UserStatus = "active" | "suspended";
export type ListingStatus = "published" | "unpublished";
export type ReportStatus = "open" | "dismissed" | "actioned";

export interface Stats {
  usersByRole: {
    userType: UserRole;
    total: number;
    suspended: number;
    joinedLast30Days: number;
  }[];
  listingsByTrade: { trade: string; total: number; unpublished: number }[];
  reports: { total: number; open: number };
}

export interface AdminUser {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  userType: UserRole;
  suspendedAt: string | null;
  createdAt: string;
}

export interface AdminListing {
  listingId: number;
  title: string;
  trade: string;
  area: string;
  priceGuide: string;
  unpublishedAt: string | null;
  createdAt: string;
  providerName: string;
  openReports: number;
}

export interface ListingReport {
  listingReportId: number;
  listingId: number;
  listingTitle: string;
  listingDescription: string;
  unpublishedAt: string | null;
  reason: string;
  status: ReportStatus;
  createdAt: string;
  providerName: string;
  reporterName: string;
  resolvedAt: string | null;
  resolverName: string;
}

export interface PageInfo {
  total: number;
  pageSize: number;
}

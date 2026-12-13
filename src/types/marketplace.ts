/** Weekday 0 is Monday; times are local "HH:mm". */
export interface WeeklyHours {
  weekday: number;
  opensAt: string;
  closesAt: string;
}

export interface Listing {
  listingId: number;
  providerId: number;
  title: string;
  description: string;
  trade: string;
  area: string;
  priceGuide: string;
  providerName: string;
  averageRating: number | null;
  reviewCount: number;
  timeSlots: WeeklyHours[];
}

export interface Provider {
  providerId: number;
  name: string;
  bio: string;
  createdAt: string;
  averageRating: number | null;
  reviewCount: number;
  workingHours: WeeklyHours[];
  listings: Listing[];
  reviews: {
    reviewId: number;
    rating: number;
    comment: string;
    createdAt: string;
    customerName: string;
    listingTitle: string;
  }[];
}

export interface ListingDetails {
  title: string;
  description: string;
  trade: string;
  area: string;
  priceGuide: string;
  timeSlots: WeeklyHours[];
}

export interface OwnListing extends ListingDetails {
  listingId: number;
  pausedAt: string | null;
  unpublishedAt: string | null;
}

export type QuoteStatus = "requested" | "accepted" | "declined";
export type BookingStatus = "confirmed" | "completed" | "cancelled";

/** `startsAt` and `endsAt` are local "YYYY-MM-DD HH:mm:ss" times. */
export interface Quote {
  quoteId: number;
  listingId: number;
  listingTitle: string;
  providerId: number;
  providerName: string;
  customerName: string;
  message: string;
  startsAt: string;
  endsAt: string;
  status: QuoteStatus;
  price: number | null;
  providerMessage: string;
  createdAt: string;
}

export interface Booking {
  bookingId: number;
  providerId: number;
  listingTitle: string;
  providerName: string;
  customerName: string;
  /** The other side's details; empty once cancelled. */
  contactEmail: string | null;
  contactPhone: string | null;
  startsAt: string;
  endsAt: string;
  status: BookingStatus;
  cancelledBy: "customer" | "provider";
  message: string;
  price: number;
  providerMessage: string;
  rating: number | null;
  comment: string | null;
}

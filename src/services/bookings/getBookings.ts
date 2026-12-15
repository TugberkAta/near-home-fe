import { bookings } from "@/constants/endpoints";
import type { PageInfo } from "@/services/admin/types";
import type { Booking } from "@/types/marketplace";
import http from "@/utils/http";

/** Newest first. `from` and `to` are dates; `to` is excluded. */
const getBookings = (query: {
  status?: string;
  from?: string;
  to?: string;
  page?: number;
}) => http.get<{ bookings: Booking[] } & PageInfo>(bookings.getBookings(), query);

export default getBookings;

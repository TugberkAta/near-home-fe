import { bookings } from "@/constants/endpoints";
import http from "@/utils/http";

const putBookingStatus = (
  bookingId: number,
  status: "completed" | "cancelled",
) => http.put(bookings.putStatus(bookingId), { status });

export default putBookingStatus;

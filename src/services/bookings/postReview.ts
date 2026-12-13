import { bookings } from "@/constants/endpoints";
import http from "@/utils/http";

const postReview = (
  bookingId: number,
  review: { rating: number; comment: string },
) => http.post(bookings.postReview(bookingId), review);

export default postReview;

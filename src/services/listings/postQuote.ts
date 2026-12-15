import { listings } from "@/constants/endpoints";
import http from "@/utils/http";

const postQuote = (
  listingId: number,
  quote: { message: string; date: string; startTime: string; endTime: string },
) => http.post(listings.postQuote(listingId), quote);

export default postQuote;

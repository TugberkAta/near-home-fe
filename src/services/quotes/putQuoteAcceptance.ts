import { quotes } from "@/constants/endpoints";
import http from "@/utils/http";

/** Also creates the booking. */
const putQuoteAcceptance = (
  quoteId: number,
  answer: { price: number; message: string },
) => http.put(quotes.putAcceptance(quoteId), answer);

export default putQuoteAcceptance;

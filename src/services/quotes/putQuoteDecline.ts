import { quotes } from "@/constants/endpoints";
import http from "@/utils/http";

const putQuoteDecline = (quoteId: number, message: string) =>
  http.put(quotes.putDecline(quoteId), { message });

export default putQuoteDecline;

import { quotes } from "@/constants/endpoints";
import type { PageInfo } from "@/services/admin/types";
import type { Quote } from "@/types/marketplace";
import http from "@/utils/http";

/** The quotes a customer sent, or a provider received. */
const getQuotes = (query: { status: string; page: number }) =>
  http.get<{ quotes: Quote[] } & PageInfo>(quotes.getQuotes(), query);

export default getQuotes;

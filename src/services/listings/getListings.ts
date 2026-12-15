import { listings } from "@/constants/endpoints";
import type { PageInfo } from "@/services/admin/types";
import type { Listing } from "@/types/marketplace";
import http from "@/utils/http";

/** Only listings customers may see. */
const getListings = (query: { trade: string; area: string; page: number }) =>
  http.get<{ listings: Listing[] } & PageInfo>(listings.getListings(), query);

export default getListings;

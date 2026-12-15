import { listings } from "@/constants/endpoints";
import type { Listing } from "@/types/marketplace";
import http from "@/utils/http";

const getListing = (listingId: number) =>
  http.get<{ listing: Listing }>(listings.getListing(listingId));

export default getListing;

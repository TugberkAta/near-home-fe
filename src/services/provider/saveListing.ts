import { provider } from "@/constants/endpoints";
import type { ListingDetails } from "@/types/marketplace";
import http from "@/utils/http";

/** Creates a listing, or updates the one with the given id. */
const saveListing = (listing: ListingDetails, listingId?: number) =>
  listingId === undefined
    ? http.post(provider.listings(), listing)
    : http.put(provider.listing(listingId), listing);

export default saveListing;

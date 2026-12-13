import { admin } from "@/constants/endpoints";
import type { ListingStatus } from "@/services/admin/types";
import http from "@/utils/http";

/** Unpublishing also closes the listing's open reports. */
const putListingStatus = (listingId: number, status: ListingStatus) =>
  http.put(admin.putListingStatus(listingId), { status });

export default putListingStatus;

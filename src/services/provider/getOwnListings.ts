import { provider } from "@/constants/endpoints";
import type { OwnListing } from "@/types/marketplace";
import http from "@/utils/http";

const getOwnListings = () =>
  http.get<{ listings: OwnListing[] }>(provider.listings());

export default getOwnListings;

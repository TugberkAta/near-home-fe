import { admin } from "@/constants/endpoints";
import type { AdminListing, PageInfo } from "@/services/admin/types";
import http from "@/utils/http";

/** Empty filters match every listing. */
const getListings = (query: { page: number; search: string; status: string }) =>
  http.get<{ listings: AdminListing[] } & PageInfo>(admin.getListings(), query);

export default getListings;

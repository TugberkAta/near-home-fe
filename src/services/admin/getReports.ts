import { admin } from "@/constants/endpoints";
import type { ListingReport, PageInfo } from "@/services/admin/types";
import http from "@/utils/http";

/** An empty status matches every report. */
const getReports = (query: { page: number; status: string }) =>
  http.get<{ reports: ListingReport[] } & PageInfo>(admin.getReports(), query);

export default getReports;

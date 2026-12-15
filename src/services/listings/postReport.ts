import { listings } from "@/constants/endpoints";
import http from "@/utils/http";

const postReport = (listingId: number, reason: string) =>
  http.post(listings.postReport(listingId), { reason });

export default postReport;

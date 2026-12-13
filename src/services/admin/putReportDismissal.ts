import { admin } from "@/constants/endpoints";
import http from "@/utils/http";

const putReportDismissal = (reportId: number) =>
  http.put(admin.putReportDismissal(reportId));

export default putReportDismissal;

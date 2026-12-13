import { admin } from "@/constants/endpoints";
import type { Stats } from "@/services/admin/types";
import http from "@/utils/http";

const getStats = () => http.get<{ stats: Stats }>(admin.getStats());

export default getStats;

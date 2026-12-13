import { provider } from "@/constants/endpoints";
import type { WeeklyHours } from "@/types/marketplace";
import http from "@/utils/http";

const getWorkingHours = () =>
  http.get<{ workingHours: WeeklyHours[] }>(provider.workingHours());

export default getWorkingHours;

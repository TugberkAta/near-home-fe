import { provider } from "@/constants/endpoints";
import type { WeeklyHours } from "@/types/marketplace";
import http from "@/utils/http";

const putWorkingHours = (workingHours: WeeklyHours[]) =>
  http.put(provider.workingHours(), { workingHours });

export default putWorkingHours;

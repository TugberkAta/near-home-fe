import { provider } from "@/constants/endpoints";
import http from "@/utils/http";

const putListingPause = (listingId: number, isPaused: boolean) =>
  http.put(provider.putListingPause(listingId), { isPaused });

export default putListingPause;

import { providers } from "@/constants/endpoints";
import type { Provider } from "@/types/marketplace";
import http from "@/utils/http";

const getProvider = (providerId: number) =>
  http.get<{ provider: Provider }>(providers.getProvider(providerId));

export default getProvider;

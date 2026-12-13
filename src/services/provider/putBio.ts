import { provider } from "@/constants/endpoints";
import http from "@/utils/http";

const putBio = (bio: string) => http.put(provider.putBio(), { bio });

export default putBio;

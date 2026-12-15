import { useParams } from "react-router-dom";
import { LoadState } from "@/components/load-state";
import { Page } from "@/components/page";
import { ProviderProfile } from "@/components/provider-profile";
import { useApiData } from "@/hooks/use-api-data";
import getProvider from "@/services/providers/getProvider";

export function ProviderProfilePage() {
  const providerId = Number(useParams().providerId);
  const state = useApiData(String(providerId), () => getProvider(providerId));
  const provider = state.data?.provider;

  return (
    <Page
      title={provider?.name ?? "Provider"}
      description="Services, working hours and reviews."
    >
      <LoadState
        state={state}
        notFoundMessage="This provider is no longer available."
      >
        {(data) => <ProviderProfile provider={data.provider} />}
      </LoadState>
    </Page>
  );
}

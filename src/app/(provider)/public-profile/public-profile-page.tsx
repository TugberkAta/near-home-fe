import { Button } from "@heroui/react";
import { useState } from "react";
import { FormDialog } from "@/components/form-dialog";
import { LoadState } from "@/components/load-state";
import { Page } from "@/components/page";
import { ProviderProfile } from "@/components/provider-profile";
import { TextArea } from "@/components/text-area";
import { useAuth } from "@/contexts/auth-hooks";
import { useApiData } from "@/hooks/use-api-data";
import putBio from "@/services/provider/putBio";
import getProvider from "@/services/providers/getProvider";

/** FR-1.1: contact details stay hidden. FR-3.2: rating is computed from reviews. */
export function PublicProfilePage() {
  const { user } = useAuth();
  const providerId = user?.userId ?? 0;
  const state = useApiData(String(providerId), () => getProvider(providerId));
  const [isEditing, setEditing] = useState(false);

  return (
    <Page
      title="Public profile"
      description="What customers see before they book."
    >
      <LoadState state={state}>
        {({ provider }) => (
          <>
            <Button
              variant="outline"
              className="self-start"
              onPress={() => setEditing(true)}
            >
              Edit description
            </Button>
            <ProviderProfile provider={provider} />
            {isEditing ? (
              <FormDialog
                title="Edit description"
                submitLabel="Save"
                onClose={() => setEditing(false)}
                onDone={state.reload}
                onSubmit={(form) => putBio(String(form.get("bio")).trim())}
              >
                <TextArea
                  id="profile-bio"
                  name="bio"
                  label="About you and your work"
                  defaultValue={provider.bio}
                  maxLength={1000}
                />
              </FormDialog>
            ) : null}
          </>
        )}
      </LoadState>
    </Page>
  );
}

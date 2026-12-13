import { Button } from "@heroui/react";
import { Flag, MapPin } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { FormDialog } from "@/components/form-dialog";
import { LoadState } from "@/components/load-state";
import { Page } from "@/components/page";
import { Rating } from "@/components/rating";
import { TextArea } from "@/components/text-area";
import { WeeklyHoursList } from "@/components/weekly-hours";
import { tradeLabel } from "@/constants/trades";
import { useAuth } from "@/contexts/auth-hooks";
import { useApiData } from "@/hooks/use-api-data";
import getListing from "@/services/listings/getListing";
import postReport from "@/services/listings/postReport";
import type { Listing } from "@/types/marketplace";
import { paths } from "@/utils/paths";
import { RequestQuoteDialog } from "./request-quote-dialog";

function ServiceView({ listing }: { listing: Listing }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dialog, setDialog] = useState<"quote" | "report" | null>(null);
  const [isReported, setReported] = useState(false);

  const isOwn = user?.userId === listing.providerId;
  const canRequest = !user || user.userType === "customer";

  // guests sign in first and come back here
  const open = (next: "quote" | "report") => {
    if (user) setDialog(next);
    else navigate(paths.signIn, { state: { from: location.pathname } });
  };

  return (
    <Page title={listing.title} description={tradeLabel(listing.trade)}>
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6">
          <p className="break-words whitespace-pre-line">
            {listing.description}
          </p>
          <p className="flex items-center gap-1.5 text-sm">
            <MapPin aria-hidden className="size-4 text-muted" />
            {listing.area}
          </p>
          <div>
            <h2 className="mb-3 font-medium">Weekly hours</h2>
            <WeeklyHoursList hours={listing.timeSlots} />
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
          <div>
            <p className="text-sm text-muted">Price guide</p>
            <p className="text-lg font-medium">{listing.priceGuide}</p>
          </div>
          <div className="flex flex-col gap-1">
            <Link
              to={paths.providerProfile(listing.providerId)}
              className="font-medium underline underline-offset-2"
            >
              {listing.providerName}
            </Link>
            <Rating
              average={listing.averageRating}
              count={listing.reviewCount}
            />
          </div>
          {canRequest ? (
            <Button onPress={() => open("quote")}>Request a quote</Button>
          ) : null}
          {isOwn ? (
            <p className="text-sm text-muted">This is your listing.</p>
          ) : isReported ? (
            <p role="status" className="text-sm text-muted">
              Thanks, an administrator will review your report.
            </p>
          ) : (
            <Button variant="ghost" size="sm" onPress={() => open("report")}>
              <Flag aria-hidden className="size-4" />
              Report this listing
            </Button>
          )}
        </section>
      </div>

      {dialog === "quote" ? (
        <RequestQuoteDialog
          listing={listing}
          onClose={() => setDialog(null)}
          onDone={() => navigate(paths.quotes)}
        />
      ) : null}
      {dialog === "report" ? (
        <FormDialog
          title="Report this listing"
          description="Tell us what is inappropriate, misleading or wrong."
          submitLabel="Send report"
          onClose={() => setDialog(null)}
          onDone={() => setReported(true)}
          onSubmit={(form) =>
            postReport(listing.listingId, String(form.get("reason")).trim())
          }
        >
          <TextArea
            id="report-reason"
            name="reason"
            label="Reason"
            required
            maxLength={500}
          />
        </FormDialog>
      ) : null}
    </Page>
  );
}

export function ServicePage() {
  const listingId = Number(useParams().listingId);
  const state = useApiData(String(listingId), () => getListing(listingId));

  // a different listing must not show the previous one while it loads
  const isCurrent = state.data?.listing.listingId === listingId;
  if (state.data && isCurrent && !state.hasError) {
    return <ServiceView key={listingId} listing={state.data.listing} />;
  }
  return (
    <Page title="Service" description="Details and weekly hours.">
      <LoadState
        state={{ ...state, data: null }}
        notFoundMessage="This service is no longer available."
      >
        {() => null}
      </LoadState>
    </Page>
  );
}

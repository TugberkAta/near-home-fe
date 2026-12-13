import { Link } from "react-router-dom";
import { Page } from "@/components/page";
import { ServiceSearch } from "@/components/service-search";
import { TRADES } from "@/constants/trades";
import { paths } from "@/utils/paths";

export function HomePage() {
  return (
    <Page
      title="Find help near home"
      description="Search local providers by trade and area."
    >
      <ServiceSearch variant="page" className="w-full max-w-2xl" />
      <div className="flex flex-wrap gap-2">
        {TRADES.map((trade) => (
          <Link
            key={trade.id}
            to={`${paths.services}?trade=${trade.id}`}
            className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-secondary"
          >
            {trade.label}
          </Link>
        ))}
      </div>
    </Page>
  );
}

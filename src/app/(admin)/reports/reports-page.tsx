import { Button } from "@heroui/react";
import { useState } from "react";
import { ConfirmDialog, type Confirmation } from "@/components/confirm-dialog";
import { DataTable } from "@/components/data-table";
import { Page } from "@/components/page";
import { StatusBadge } from "@/components/status-badge";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getReports from "@/services/admin/getReports";
import putReportDismissal from "@/services/admin/putReportDismissal";
import type { ListingReport, ReportStatus } from "@/services/admin/types";
import { formatDate } from "@/utils/format-date";
import { unpublishConfirmation } from "../listings/listing-confirmations";

const STATUS_LABELS: Record<ReportStatus, string> = {
  open: "Open",
  actioned: "Listing unpublished",
  dismissed: "Dismissed",
};

function dismissConfirmation(report: ListingReport): Confirmation {
  return {
    title: "Dismiss this report?",
    description: `"${report.listingTitle}" stays as it is. This can't be undone.`,
    confirmLabel: "Dismiss",
    action: () => putReportDismissal(report.listingReportId),
  };
}

/** FR-3.3: review reports, then unpublish the listing or dismiss the report. */
export function ReportsPage() {
  const filters = useTableFilters();
  const status = filters.get("status") || "open";
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const { data, isLoading, hasError, reload } = useApiData(filters.key, () =>
    getReports({ page: filters.page, status }),
  );

  return (
    <Page
      title="Reported listings"
      description="Unpublish the listing, or dismiss the report if nothing is wrong."
    >
      <div role="group" aria-label="Report status" className="flex flex-wrap gap-2">
        {Object.entries(STATUS_LABELS).map(([id, label]) => (
          <Button
            key={id}
            size="sm"
            variant={status === id ? "primary" : "outline"}
            aria-pressed={status === id}
            onPress={() => filters.update("status", id === "open" ? "" : id)}
          >
            {label}
          </Button>
        ))}
      </div>

      <DataTable
        label="Reports"
        rows={data?.reports}
        rowKey={(report) => report.listingReportId}
        emptyMessage={
          status === "open" ? "No open reports." : "No reports with this status."
        }
        isLoading={isLoading}
        hasError={hasError}
        onRetry={reload}
        page={filters.page}
        total={data?.total ?? 0}
        pageSize={data?.pageSize ?? 1}
        onPageChange={(page) => filters.update("page", String(page))}
        columns={[
          {
            header: "Listing",
            className: "max-w-72",
            cell: (report) => (
              <>
                <p className="font-medium">{report.listingTitle}</p>
                <p className="text-muted">{report.providerName}</p>
                <p className="mt-1 line-clamp-3 break-words text-muted">
                  {report.listingDescription}
                </p>
              </>
            ),
          },
          {
            header: "Reason",
            className: "max-w-80",
            cell: (report) => (
              <>
                <p className="break-words">{report.reason}</p>
                <p className="mt-1 text-muted">
                  {report.reporterName}, {formatDate(report.createdAt)}
                </p>
              </>
            ),
          },
          {
            header: "Status",
            cell: (report) => (
              <>
                <StatusBadge
                  tone={report.status === "open" ? "attention" : "neutral"}
                >
                  {STATUS_LABELS[report.status]}
                </StatusBadge>
                {report.resolvedAt ? (
                  <p className="mt-1 text-muted">
                    {report.resolverName}, {formatDate(report.resolvedAt)}
                  </p>
                ) : null}
              </>
            ),
          },
          {
            header: "Actions",
            className: "text-right",
            cell: (report) =>
              report.status === "open" ? (
                <div className="flex justify-end gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onPress={() => setConfirmation(dismissConfirmation(report))}
                  >
                    Dismiss
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onPress={() =>
                      setConfirmation(
                        unpublishConfirmation(
                          report.listingId,
                          report.listingTitle,
                        ),
                      )
                    }
                  >
                    Unpublish
                  </Button>
                </div>
              ) : null,
          },
        ]}
      />

      {confirmation ? (
        <ConfirmDialog
          confirmation={confirmation}
          onClose={() => setConfirmation(null)}
          onDone={reload}
        />
      ) : null}
    </Page>
  );
}

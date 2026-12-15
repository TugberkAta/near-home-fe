import type { Confirmation } from "@/components/confirm-dialog";
import putListingStatus from "@/services/admin/putListingStatus";

export function unpublishConfirmation(
  listingId: number,
  title: string,
): Confirmation {
  return {
    title: `Unpublish "${title}"?`,
    description:
      "Customers won't see it any more, and its open reports are closed. Its history is kept.",
    confirmLabel: "Unpublish",
    isDestructive: true,
    action: () => putListingStatus(listingId, "unpublished"),
  };
}

export function publishConfirmation(
  listingId: number,
  title: string,
): Confirmation {
  return {
    title: `Publish "${title}" again?`,
    description: "Customers will be able to find and request it.",
    confirmLabel: "Publish",
    action: () => putListingStatus(listingId, "published"),
  };
}

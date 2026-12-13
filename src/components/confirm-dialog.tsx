import { AlertDialog, Button } from "@heroui/react";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-hooks";

export interface Confirmation {
  title: string;
  description: string;
  confirmLabel: string;
  isDestructive?: boolean;
  action: () => Promise<unknown>;
}

/** Asks before running an API action, and stays open if the action fails. */
export function ConfirmDialog({
  confirmation,
  onClose,
  onDone,
}: {
  confirmation: Confirmation;
  onClose: () => void;
  onDone: () => void;
}) {
  const { withSession } = useAuth();
  const [isRunning, setRunning] = useState(false);
  const [hasError, setError] = useState(false);

  const confirm = async () => {
    setRunning(true);
    setError(false);
    try {
      await withSession(confirmation.action);
      onDone();
      onClose();
    } catch {
      setError(true);
      setRunning(false);
    }
  };

  return (
    <AlertDialog.Backdrop
      isOpen
      onOpenChange={(open) => {
        if (!open && !isRunning) onClose();
      }}
    >
      <AlertDialog.Container size="sm">
        <AlertDialog.Dialog>
          <AlertDialog.Header>
            <AlertDialog.Heading>{confirmation.title}</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <p>{confirmation.description}</p>
            {hasError ? (
              <p role="alert" className="mt-3 text-danger">
                That didn't work. Try again, or reload the page.
              </p>
            ) : null}
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <Button variant="outline" isDisabled={isRunning} onPress={onClose}>
              Cancel
            </Button>
            <Button
              variant={confirmation.isDestructive ? "danger" : "primary"}
              isDisabled={isRunning}
              onPress={confirm}
            >
              {confirmation.confirmLabel}
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  );
}

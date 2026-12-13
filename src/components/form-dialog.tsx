import { Button, Modal } from "@heroui/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { useAuth } from "@/contexts/auth-hooks";
import { apiErrorMessage } from "@/utils/api-error-message";

/** A form in a dialog. It stays open, with the reason, when saving fails. */
export function FormDialog({
  title,
  description,
  submitLabel,
  errorMessage = "",
  canSubmit = () => true,
  onSubmit,
  onClose,
  onDone,
  children,
}: {
  title: string;
  description?: string;
  submitLabel: string;
  /** A problem the form found itself. */
  errorMessage?: string;
  canSubmit?: () => boolean;
  onSubmit: (form: FormData) => Promise<unknown>;
  onClose: () => void;
  onDone: () => void;
  children: ReactNode;
}) {
  const { withSession } = useAuth();
  const [isSaving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    if (!canSubmit()) return;
    setSaving(true);
    try {
      await withSession(() => onSubmit(form));
      onDone();
      onClose();
    } catch (submitError) {
      setError(apiErrorMessage(submitError));
      setSaving(false);
    }
  };

  return (
    <Modal.Backdrop
      isOpen
      isDismissable={false}
      onOpenChange={(open) => {
        if (!open && !isSaving) onClose();
      }}
    >
      <Modal.Container size="lg" scroll="outside">
        <Modal.Dialog>
          <form onSubmit={submit} className="flex flex-col gap-5">
            <Modal.Header>
              <Modal.Heading>{title}</Modal.Heading>
              {description ? (
                <p className="text-sm text-muted">{description}</p>
              ) : null}
            </Modal.Header>
            <Modal.Body className="flex flex-col gap-4 text-foreground">
              {children}
              {error || errorMessage ? (
                <p role="alert" className="text-sm text-danger">
                  {error || errorMessage}
                </p>
              ) : null}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="outline" isDisabled={isSaving} onPress={onClose}>
                Cancel
              </Button>
              <Button type="submit" isDisabled={isSaving}>
                {submitLabel}
              </Button>
            </Modal.Footer>
          </form>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}

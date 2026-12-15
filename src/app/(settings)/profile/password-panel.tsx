import { Button } from "@heroui/react";
import { KeyRound } from "lucide-react";

/**
 * TODO: enable once the /recover-password/:shortcode page exists.
 * The API already has POST /recovery-request and PUT /update-password/:shortcode.
 */
export function PasswordPanel() {
  return (
    <section className="flex max-w-2xl flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-muted">
          <KeyRound className="size-4" />
        </span>
        <div>
          <h2 className="font-medium">Password</h2>
          <p className="mt-0.5 text-sm text-muted">
            Change your password with a reset link sent to your email. This
            isn't available yet.
          </p>
        </div>
      </div>
      <div className="flex justify-end">
        <Button variant="outline" isDisabled>
          Send reset link
        </Button>
      </div>
    </section>
  );
}

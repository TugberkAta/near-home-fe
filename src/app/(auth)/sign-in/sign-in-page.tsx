import { Button } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { TextField } from "@/components/text-field";
import { useAuth } from "@/contexts/auth-hooks";
import { ApiError } from "@/utils/http";
import { paths } from "@/utils/paths";

function loginErrorMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 401) {
    return "Email or password is incorrect.";
  }
  if (error instanceof ApiError && error.status === 403) {
    return "This account is suspended.";
  }
  return "Couldn't sign you in. Try again in a moment.";
}

export function SignInPage() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setSubmitting(true);
    try {
      // GuestOnly redirects to the user's panel once they are signed in
      await login({
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
    } catch (loginError) {
      setError(loginErrorMessage(loginError));
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div>
          <img src="/favicon.svg" alt="" className="size-10" />
          <h1 className="mt-4 text-2xl font-semibold tracking-tight">
            Sign in to NearHome
          </h1>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <TextField
            id="email"
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            required
          />
          <TextField
            id="password"
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            required
          />
          {error ? (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full" isDisabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <Link to={paths.services} className="text-sm font-medium underline">
          Browse without signing in
        </Link>
      </div>
    </main>
  );
}

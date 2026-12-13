import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Page } from "@/components/page";
import { TextField } from "@/components/text-field";
import { useAuth } from "@/contexts/auth-hooks";
import type { User } from "@/types/user";
import { ApiError } from "@/utils/http";
import {
  userDisplayName,
  userInitials,
  userRoleLabel,
  usesAdminPanel,
} from "@/utils/user-display";
import { PasswordPanel } from "./password-panel";

// These limits match the API: PUT /edit/user
const nameSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(50, `${label} can be at most 50 characters.`);

const phoneSchema = z
  .string()
  .trim()
  .max(20, "Phone can be at most 20 characters.")
  .refine(
    (value) =>
      value === "" ||
      (/^\+?[\d\s()-]+$/.test(value) &&
        /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
    "Enter a valid phone number.",
  );

// Customers and providers get each other's phone once a booking is confirmed,
// so it is required for them; administrators never take part in a booking.
const profileSchema = (phoneRequired: boolean) =>
  z.object({
    firstName: nameSchema("First name"),
    lastName: nameSchema("Last name"),
    phoneNumber: phoneRequired
      ? phoneSchema.refine((value) => value !== "", "Phone is required.")
      : phoneSchema,
  });

type ProfileFormValues = z.infer<ReturnType<typeof profileSchema>>;

function ProfileForm({ user }: { user: User }) {
  const { updateUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const takesBookings = !usesAdminPanel(user);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema(takesBookings)),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      phoneNumber: user.phoneNumber,
    },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    setSaved(false);
    try {
      await updateUser(values);
      reset(values);
      setSaved(true);
    } catch (error) {
      const fieldErrors = Object.entries(
        error instanceof ApiError ? error.fields : {},
      );
      for (const [field, message] of fieldErrors) {
        if (field in values) {
          setError(field as keyof ProfileFormValues, { message });
        }
      }
      if (fieldErrors.length === 0) {
        setError("root", { message: "Couldn't save your changes. Try again." });
      }
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex max-w-2xl flex-col gap-6 rounded-2xl border border-border bg-surface p-6"
    >
      <div className="flex items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent font-semibold text-accent-foreground">
          {userInitials(user)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium">{userDisplayName(user)}</p>
          <p className="truncate text-sm text-muted">{userRoleLabel(user)}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="first-name"
          label="First name"
          autoComplete="given-name"
          aria-required
          error={errors.firstName?.message}
          {...register("firstName")}
        />
        <TextField
          id="last-name"
          label="Last name"
          autoComplete="family-name"
          aria-required
          error={errors.lastName?.message}
          {...register("lastName")}
        />
      </div>

      <TextField
        id="email"
        label="Email"
        type="email"
        value={user.email}
        readOnly
      />

      <TextField
        id="phone"
        label="Phone"
        type="tel"
        autoComplete="tel"
        aria-required={takesBookings}
        error={errors.phoneNumber?.message}
        hint={
          user.userType === "provider"
            ? "Customers can't see your phone or email until a booking is confirmed."
            : undefined
        }
        {...register("phoneNumber")}
      />

      <div className="flex items-center justify-end gap-4">
        {errors.root ? (
          <p role="alert" className="text-sm text-danger">
            {errors.root.message}
          </p>
        ) : null}
        <p role="status" className="text-sm text-muted">
          {saved && !isDirty ? "Changes saved." : null}
        </p>
        <Button type="submit" isDisabled={!isDirty || isSubmitting}>
          {isSubmitting ? "Saving…" : "Save"}
        </Button>
      </div>
    </form>
  );
}

export function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <Page title="Profile" description="Update your basic account details.">
      <ProfileForm key={user.userId} user={user} />
      <PasswordPanel />
    </Page>
  );
}

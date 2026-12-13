/** The roles in SRS section 4, plus super admins, who manage the whole site. */
export type UserRole = "customer" | "provider" | "admin" | "super_admin";

export interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  userType: UserRole;
}

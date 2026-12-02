export const ROLES = {
  ADMIN: "Admin",
  MANAGER: "Manager",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

// Drivers have no login (SMS-only, per README.md) - there is no Driver
// entry here and no Driver role in the JWT payload. The Users collection
// (and its auth) only ever covers Admin/Manager.
export const USER_ROLES = [ROLES.ADMIN, ROLES.MANAGER] as const;

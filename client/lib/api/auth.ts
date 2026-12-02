import { apiFetch } from "./client";

export type Role = "Admin" | "Manager";

// Full profile, only available right after /auth/login (cached in
// useAuthStore for the session). GET /auth/me only returns the JWT
// payload below - there's no "who am I" profile endpoint yet.
export interface SessionUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  isActive: boolean;
}

export interface AuthMe {
  id: string;
  role: Role;
}

export const login = (email: string, password: string) =>
  apiFetch<SessionUser>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const logout = () => apiFetch<{ message: string }>("/auth/logout", { method: "POST" });

export const getMe = () => apiFetch<AuthMe>("/auth/me");

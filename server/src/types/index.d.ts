import type { Role } from "@/constants/roles.js";

export interface ISerializedError {
  message: string;
  field?: string;
}

export interface IAPIResponse<T> {
  success: true;
  data: T[] | T;
}

export interface IErrorResponse<T> {
  success: false;
  errors: T[];
}

export interface AuthUser {
  id: string;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

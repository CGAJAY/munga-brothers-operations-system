const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

export interface ApiErrorDetail {
  message: string;
  field?: string;
}

interface ApiSuccess<T> {
  success: true;
  data: T;
}

interface ApiFailure {
  success: false;
  errors: ApiErrorDetail[];
}

export class ApiError extends Error {
  status: number;
  errors: ApiErrorDetail[];

  constructor(message: string, status: number, errors: ApiErrorDetail[]) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

// Thin wrapper around the backend's /api/v1 envelope ({success,data} /
// {success,errors}). Always sends credentials so the httpOnly session
// cookie (set by POST /auth/login) is included on every request.
export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const body = (await res.json().catch(() => null)) as ApiSuccess<T> | ApiFailure | null;

  if (!res.ok || !body || !body.success) {
    const errors =
      body && !body.success ? body.errors : [{ message: "Something went wrong. Please try again." }];
    throw new ApiError(errors[0]?.message ?? "Request failed", res.status, errors);
  }

  return body.data;
}

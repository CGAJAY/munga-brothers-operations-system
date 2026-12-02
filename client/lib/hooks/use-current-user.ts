import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/lib/api/auth";

export const CURRENT_USER_QUERY_KEY = ["auth", "me"] as const;

// Server state (who's logged in, per the session cookie) - this belongs in
// react-query's cache, not a plain client store. A 401 surfaces as
// isError; callers redirect to /login on that.
export function useCurrentUser() {
  return useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: getMe,
  });
}

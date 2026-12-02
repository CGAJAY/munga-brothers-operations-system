"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { logout } from "@/lib/api/auth";
import { useCurrentUser, CURRENT_USER_QUERY_KEY } from "@/lib/hooks/use-current-user";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ComingSoonCard } from "@/components/dashboard/ComingSoonCard";
import { dashboardNav } from "@/components/dashboard/nav-items";

export default function DashboardPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: user, isPending, isError } = useCurrentUser();

  useEffect(() => {
    if (isError) router.replace("/login");
  }, [isError, router]);

  const handleLogout = async () => {
    await logout().catch(() => {
      // Even if the request fails, clear local state and send the user
      // back to the login screen - staying "logged in" visually while the
      // server call failed would be worse than a false logout.
    });
    queryClient.removeQueries({ queryKey: CURRENT_USER_QUERY_KEY });
    router.replace("/login");
  };

  if (isPending || isError) {
    return (
      <div className="flex min-h-screen bg-background">
        <div className="hidden lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-sidebar-border lg:bg-sidebar" />
        <div className="flex flex-1 flex-col">
          <div className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="size-9 rounded-full" />
          </div>
          <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3 lg:p-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-36 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <DashboardShell role={user.role} onLogout={handleLogout}>
      <div className="rounded-xl border border-dashed border-border bg-card p-6">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="mt-2 text-muted-foreground">
          Signed in as <span className="font-medium text-foreground">{user.role}</span>.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardNav.map((item) => (
          <ComingSoonCard key={item.id} {...item} />
        ))}
      </div>
    </DashboardShell>
  );
}

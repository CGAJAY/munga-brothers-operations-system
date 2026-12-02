"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/marketing/Logo";
import { logout } from "@/lib/api/auth";
import { useCurrentUser, CURRENT_USER_QUERY_KEY } from "@/lib/hooks/use-current-user";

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
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <Logo />
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="size-4" />
          Logout
        </Button>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="mt-2 text-muted-foreground">
          Signed in as <span className="font-medium text-foreground">{user.role}</span>.
        </p>
        <p className="mt-8 rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
          This is a placeholder. The real Admin/Manager operations dashboard
          (orders, dispatch, drivers, trucks, reports) gets built here next.
        </p>
      </main>
    </div>
  );
}

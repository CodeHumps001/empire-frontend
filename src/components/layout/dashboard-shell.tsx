"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar, NavItem } from "./sidebar";
import { Topbar } from "./topbar";
import { useAuth } from "@/lib/auth-context";
import { dashboardPathForRole } from "@/lib/roles";
import { Role } from "@/types";
import { Loader2 } from "lucide-react";

export function DashboardShell({
  children,
  items,
  profileHref,
  allowedRoles,
}: {
  children: React.ReactNode;
  items: NavItem[];
  profileHref: string;
  allowedRoles: Role[];
}) {
  const { user, hospital, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.mustChangePassword) {
      router.replace(`${profileHref}?forcePasswordChange=1`);
      return;
    }
    if (!allowedRoles.includes(user.role)) {
      router.replace(dashboardPathForRole(user.role));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Sidebar items={items} hospitalName={hospital?.name} />
      <Topbar items={items} profileHref={profileHref} />
      <main className="lg:pl-64 px-4 py-6 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}

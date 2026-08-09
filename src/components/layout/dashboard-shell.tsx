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
  }, [user, loading, router, profileHref, allowedRoles]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        {/* Updated spinner to look super clean and match our coral theme */}
        <Loader2 className="h-6 w-6 animate-spin text-[#FF5A5F]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50/50 flex">
      {/* 1. Left Fixed Sidebar */}
      <Sidebar items={items} hospitalName={hospital?.name} />

      {/* 2. Right Adaptive Layout Engine */}
      <div className="flex flex-col flex-1 min-w-0 lg:pl-64">
        {/* Topbar now rests seamlessly inside the padded layout wrapper */}
        <Topbar items={items} profileHref={profileHref} />

        {/* Main Application Workspace view */}
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-6xl w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}

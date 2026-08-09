"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { LayoutDashboard, Users, CalendarCheck, Settings, UserCircle } from "lucide-react";

const items = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Staff", href: "/admin/staff", icon: Users },
  { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
  { label: "Hospital Settings", href: "/admin/settings", icon: Settings },
  { label: "Profile", href: "/admin/profile", icon: UserCircle },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell items={items} profileHref="/admin/profile" allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
      {children}
    </DashboardShell>
  );
}

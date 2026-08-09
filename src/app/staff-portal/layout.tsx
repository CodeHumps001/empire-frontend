"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { LayoutDashboard, CalendarCheck, UserCircle } from "lucide-react";

const items = [
  { label: "Dashboard", href: "/staff-portal/dashboard", icon: LayoutDashboard },
  { label: "My Attendance", href: "/staff-portal/attendance", icon: CalendarCheck },
  { label: "Profile", href: "/staff-portal/profile", icon: UserCircle },
];

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell items={items} profileHref="/staff-portal/profile" allowedRoles={["STAFF"]}>
      {children}
    </DashboardShell>
  );
}

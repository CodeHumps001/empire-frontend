"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Building2, UserCircle } from "lucide-react";

const items = [
  { label: "Hospitals", href: "/platform/dashboard", icon: Building2 },
  { label: "Profile", href: "/platform/profile", icon: UserCircle },
];

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell items={items} profileHref="/platform/profile" allowedRoles={["SUPER_ADMIN"]}>
      {children}
    </DashboardShell>
  );
}

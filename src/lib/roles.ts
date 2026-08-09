import { Role } from "@/types";

/** Where each role lands after login / after a forced password change. */
export function dashboardPathForRole(role: Role): string {
  if (role === "STAFF") return "/staff-portal/dashboard";
  if (role === "SUPER_ADMIN") return "/platform/dashboard";
  return "/admin/dashboard";
}

export function profilePathForRole(role: Role): string {
  if (role === "STAFF") return "/staff-portal/profile";
  if (role === "SUPER_ADMIN") return "/platform/profile";
  return "/admin/profile";
}

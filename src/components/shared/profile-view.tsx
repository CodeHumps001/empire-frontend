"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PasswordInput } from "@/components/shared/password-input";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiClientError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { initials, cn } from "@/lib/utils";
import { ShieldAlert, KeyRound, UserCircle } from "lucide-react";

// Add "as const" at the very end of your object definition
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
} as const; // 👈 Locks literal types for TypeScript compliance

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring", // 👈 Now typed correctly as the literal "spring" instead of a generic string
      stiffness: 100,
      damping: 15,
    },
  },
} as const; // 👈 Locks literal types for TypeScript compliance

export function ProfileView() {
  const { user, hospital, refresh } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  const forceChange = params.get("forcePasswordChange") === "1";

  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pw, setPw] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (user)
      setForm({
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone ?? "",
      });
  }, [user]);

  if (!user) {
    return (
      <Skeleton className="h-96 w-full max-w-2xl rounded-2xl bg-neutral-100" />
    );
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.patch("/profile", {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone || undefined,
      });
      await refresh();
      toast.success("Profile saved successfully");
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Failed to update profile info",
      );
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (pw.newPassword !== pw.confirmPassword) {
      toast.error("New confirmation passwords do not match");
      return;
    }
    setSavingPassword(true);
    try {
      await api.post("/auth/change-password", {
        currentPassword: pw.currentPassword,
        newPassword: pw.newPassword,
      });
      toast.success("Security credentials securely updated");
      setPw({ currentPassword: "", newPassword: "", confirmPassword: "" });
      await refresh();
      if (forceChange) {
        // Automatically route back into the premium localized shells
        router.replace(
          user?.role === "STAFF"
            ? "/staff-portal/dashboard"
            : "/admin/dashboard",
        );
      }
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Password modification failed",
      );
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <motion.div
      className="space-y-6 max-w-2xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="space-y-0.5">
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
          Account Profile
        </h1>
        <p className="text-sm font-semibold text-neutral-400">
          Manage your workspace identity and password properties.
        </p>
      </motion.div>

      {/* High-Attention Temporary Password Forced Reset Flag */}
      {forceChange && (
        <motion.div variants={itemVariants}>
          <div className="flex items-start gap-4 rounded-2xl border border-[#FF5A5F]/20 bg-[#FF5A5F]/5 p-4 animate-pulse">
            <ShieldAlert className="h-5 w-5 text-[#FF5A5F] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#FF5A5F] tracking-tight">
                Set a unique password to continue
              </p>
              <p className="text-xs font-semibold text-neutral-500 mt-0.5 leading-relaxed">
                You are currently navigating with a temporary system password.
                Please establish your custom permanent credentials below to
                unblock full workspace actions.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* CARD MODULE 1: Personal profile definitions */}
      <motion.div variants={itemVariants}>
        <Card className="rounded-2xl border border-neutral-100 shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b border-neutral-50 px-6 py-4.5 bg-white">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A5F]/10 text-[#FF5A5F]">
                <UserCircle className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-0.5">
                <CardTitle className="text-base font-extrabold text-neutral-800 tracking-tight">
                  Personal Information
                </CardTitle>
                <CardDescription className="text-xs font-medium text-neutral-400">
                  Your visibility credentials as seen across facility registers.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-neutral-50">
              <Avatar className="h-16 w-16 border border-neutral-100 shadow-inner">
                <AvatarFallback className="bg-gradient-to-tr from-[#FF5A5F]/10 to-[#FF7E67]/10 text-[#FF5A5F] font-extrabold text-sm">
                  {initials(user.firstName, user.lastName)}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-0.5">
                <p className="font-bold text-neutral-800 tracking-tight">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-sm font-medium text-neutral-400">
                  {user.email}
                </p>
                <div className="flex gap-1.5 mt-2">
                  <Badge
                    variant="outline"
                    className="rounded-md font-bold border-neutral-200 text-neutral-500 text-[10px] bg-neutral-50"
                  >
                    {user.role}
                  </Badge>
                  {hospital && (
                    <Badge
                      variant="secondary"
                      className="rounded-md font-bold text-[10px] bg-neutral-100 text-neutral-600 border-none"
                    >
                      {hospital.name}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="font-bold text-neutral-700 text-xs">
                    First name
                  </Label>
                  <Input
                    value={form.firstName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, firstName: e.target.value }))
                    }
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-bold text-neutral-700 text-xs">
                    Last name
                  </Label>
                  <Input
                    value={form.lastName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, lastName: e.target.value }))
                    }
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="font-bold text-neutral-700 text-xs">
                  Phone number
                </Label>
                <Input
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="Optional"
                  className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                />
              </div>

              {(user.department || user.position) && (
                <div className="grid grid-cols-2 gap-4 text-sm pt-2 bg-neutral-50/50 border border-neutral-100 p-4 rounded-xl">
                  {user.department && (
                    <div className="space-y-0.5">
                      <p className="text-neutral-400 font-bold text-[10px] uppercase tracking-wider">
                        Department
                      </p>
                      <p className="font-bold text-neutral-700">
                        {user.department}
                      </p>
                    </div>
                  )}
                  {user.position && (
                    <div className="space-y-0.5">
                      <p className="text-neutral-400 font-bold text-[10px] uppercase tracking-wider">
                        Position
                      </p>
                      <p className="font-bold text-neutral-700">
                        {user.position}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2">
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-[#FF5A5F] to-[#FF7E67] hover:opacity-95 text-white font-bold rounded-xl px-5 h-10 shadow-sm"
                  loading={savingProfile}
                >
                  Save profile changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* PART 1 BOUNDARY REACHED: PASSWORD FORM MANAGEMENT CONTINUES IN PART 2 */}
      {/* CARD MODULE 2: Password modifications block */}
      <motion.div variants={itemVariants}>
        <Card
          className={cn(
            "rounded-2xl border bg-white overflow-hidden transition-all duration-300",
            forceChange
              ? "border-[#FF5A5F]/40 ring-4 ring-[#FF5A5F]/10 shadow-xl shadow-[#FF5A5F]/5"
              : "border-neutral-100 shadow-sm",
          )}
        >
          <CardHeader className="border-b border-neutral-50 px-6 py-4.5 bg-white">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A5F]/10 text-[#FF5A5F]">
                <KeyRound className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-0.5">
                <CardTitle className="text-base font-extrabold text-neutral-800 tracking-tight">
                  Security Credentials
                </CardTitle>
                <CardDescription className="text-xs font-medium text-neutral-400">
                  {forceChange
                    ? "A secure update is required before you can access the system layout."
                    : "Update your security baseline with a strong password structure."}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-1.5">
                <Label className="font-bold text-neutral-700 text-xs">
                  Current password
                </Label>
                <PasswordInput
                  value={pw.currentPassword}
                  onChange={(e) =>
                    setPw((p) => ({ ...p, currentPassword: e.target.value }))
                  }
                  className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="font-bold text-neutral-700 text-xs">
                    New password
                  </Label>
                  <PasswordInput
                    value={pw.newPassword}
                    onChange={(e) =>
                      setPw((p) => ({ ...p, newPassword: e.target.value }))
                    }
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                    minLength={8}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-bold text-neutral-700 text-xs">
                    Confirm new password
                  </Label>
                  <PasswordInput
                    value={pw.confirmPassword}
                    onChange={(e) =>
                      setPw((p) => ({ ...p, confirmPassword: e.target.value }))
                    }
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                    minLength={8}
                    required
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="bg-neutral-900 text-white font-bold rounded-xl px-5 h-10 hover:bg-neutral-800 transition-colors shadow-sm"
                  loading={savingPassword}
                >
                  Update security password
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

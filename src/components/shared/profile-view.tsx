"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PasswordInput } from "@/components/shared/password-input";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiClientError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { initials } from "@/lib/utils";
import { ShieldAlert, KeyRound, UserCircle } from "lucide-react";

export function ProfileView() {
  const { user, hospital, refresh } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  const forceChange = params.get("forcePasswordChange") === "1";

  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pw, setPw] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (user) setForm({ firstName: user.firstName, lastName: user.lastName, phone: user.phone ?? "" });
  }, [user]);

  if (!user) {
    return <Skeleton className="h-96 w-full max-w-2xl rounded-2xl" />;
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.patch("/profile", { firstName: form.firstName, lastName: form.lastName, phone: form.phone || undefined });
      await refresh();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (pw.newPassword !== pw.confirmPassword) {
      toast.error("New passwords don't match");
      return;
    }
    setSavingPassword(true);
    try {
      await api.post("/auth/change-password", { currentPassword: pw.currentPassword, newPassword: pw.newPassword });
      toast.success("Password changed successfully");
      setPw({ currentPassword: "", newPassword: "", confirmPassword: "" });
      await refresh();
      if (forceChange) {
        router.replace(user.role === "STAFF" ? "/staff-portal/dashboard" : "/admin/dashboard");
      }
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to change password");
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your personal information and password.</p>
      </div>

      {forceChange && (
        <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
          <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-primary">Set a new password to continue</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              You're using a temporary password. Please set your own password below before continuing.
            </p>
          </div>
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><UserCircle className="h-4.5 w-4.5" /></div>
            <div>
              <CardTitle className="text-base">Personal information</CardTitle>
              <CardDescription>Your details as seen by hospital admins.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="h-16 w-16 text-lg">
              <AvatarFallback>{initials(user.firstName, user.lastName)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{user.firstName} {user.lastName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="flex gap-2 mt-1.5">
                <Badge variant="outline">{user.role}</Badge>
                {hospital && <Badge variant="secondary">{hospital.name}</Badge>}
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>First name</Label>
                <Input value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} required />
              </div>
              <div className="space-y-1.5">
                <Label>Last name</Label>
                <Input value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Phone number</Label>
              <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="Optional" />
            </div>
            {(user.department || user.position) && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                {user.department && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Department</p>
                    <p className="font-medium">{user.department}</p>
                  </div>
                )}
                {user.position && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Position</p>
                    <p className="font-medium">{user.position}</p>
                  </div>
                )}
              </div>
            )}
            <Button type="submit" loading={savingProfile}>Save changes</Button>
          </form>
        </CardContent>
      </Card>

      <Card className={forceChange ? "ring-2 ring-primary" : ""}>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><KeyRound className="h-4.5 w-4.5" /></div>
            <div>
              <CardTitle className="text-base">Change password</CardTitle>
              <CardDescription>{forceChange ? "Required before you can continue." : "Use a strong, unique password."}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Current password</Label>
              <PasswordInput value={pw.currentPassword} onChange={(e) => setPw((p) => ({ ...p, currentPassword: e.target.value }))} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>New password</Label>
                <PasswordInput value={pw.newPassword} onChange={(e) => setPw((p) => ({ ...p, newPassword: e.target.value }))} minLength={8} required />
              </div>
              <div className="space-y-1.5">
                <Label>Confirm new password</Label>
                <PasswordInput value={pw.confirmPassword} onChange={(e) => setPw((p) => ({ ...p, confirmPassword: e.target.value }))} minLength={8} required />
              </div>
            </div>
            <Button type="submit" loading={savingPassword}>Change password</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { HeartPulse, ArrowRight, ArrowLeft, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/shared/password-input";
import { useAuth } from "@/lib/auth-context";
import { ApiClientError } from "@/lib/api";

export default function RegisterPage() {
  const { registerHospital } = useAuth();

  const [form, setForm] = useState({
    hospitalName: "",
    address: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<{ hospitalName: string; adminEmail: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    setLoading(true);
    try {
      const result = await registerHospital({
        hospitalName: form.hospitalName.trim(),
        address: form.address.trim() || undefined,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || undefined,
        password: form.password,
      });
      setSubmitted({ hospitalName: result.hospital.name, adminEmail: result.adminEmail });
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: branding panel */}
      <div className="hidden lg:flex relative flex-col justify-between bg-primary p-12 text-primary-foreground overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <Link href="/" className="relative flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
            <HeartPulse className="h-5 w-5" />
          </div>
          <span className="text-base font-bold">Divine Netcare</span>
        </Link>
        <div className="relative max-w-md">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance">
            Set up your hospital's workspace in minutes.
          </h2>
          <p className="mt-4 text-primary-foreground/85 text-sm leading-relaxed">
            You'll get your own private workspace to add staff, track geofenced attendance, and export reports.
            New hospitals go through a quick approval step before first login — we'll email you once you're in.
          </p>
        </div>
        <p className="relative text-xs text-primary-foreground/70">© {new Date().getFullYear()} Divine Netcare</p>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="text-base font-bold">Divine Netcare</span>
          </Link>

          <Link href="/login" className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to login
          </Link>

          {submitted ? (
            <div className="rounded-2xl border border-border bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success mb-4">
                <MailCheck className="h-6 w-6" />
              </div>
              <h1 className="text-lg font-bold">Registration received!</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{submitted.hospitalName}</span> is pending approval.
                We'll email <span className="font-medium text-foreground">{submitted.adminEmail}</span> as soon as
                it's reviewed — usually quick. You'll be able to log in right after that.
              </p>
              <Button variant="outline" className="mt-6 w-full" asChild>
                <Link href="/login">Back to login</Link>
              </Button>
            </div>
          ) : (
          <>
          <h1 className="text-2xl font-bold tracking-tight">Register your hospital</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Create a workspace for your hospital and your own admin account. No credit card, no waiting.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Hospital details</p>
              <div className="space-y-1.5">
                <Label htmlFor="hospitalName">Hospital name</Label>
                <Input
                  id="hospitalName"
                  placeholder="e.g. Divine Netcare Hospital"
                  value={form.hospitalName}
                  onChange={(e) => setForm((f) => ({ ...f, hospitalName: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address">Address (optional)</Label>
                <Input
                  id="address"
                  placeholder="City, region, country"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-4 pt-1 border-t border-border">
              <p className="text-xs font-bold uppercase tracking-wide text-primary pt-4">Your admin account</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} required />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="you@hospital.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input id="phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <PasswordInput id="password" placeholder="At least 8 characters" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} minLength={8} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="confirmPassword">Confirm password</Label>
                  <PasswordInput id="confirmPassword" value={form.confirmPassword} onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))} minLength={8} required />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Create workspace <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Already have a workspace?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
          </>
          )}
        </div>
      </div>
    </div>
  );
}

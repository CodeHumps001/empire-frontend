"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { HeartPulse, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/shared/password-input";
import { useAuth } from "@/lib/auth-context";
import { dashboardPathForRole, profilePathForRole } from "@/lib/roles";
import { ApiClientError } from "@/lib/api";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { login, user } = useAuth();

  const [hospitalSlug, setHospitalSlug] = useState(params.get("hospital") ?? "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.replace(
        user.mustChangePassword
          ? profilePathForRole(user.role) + "?forcePasswordChange=1"
          : dashboardPathForRole(user.role),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const loggedInUser = await login(hospitalSlug.trim().toLowerCase(), email.trim().toLowerCase(), password);
      toast.success("Welcome back!");
      router.replace(
        loggedInUser.mustChangePassword
          ? profilePathForRole(loggedInUser.role) + "?forcePasswordChange=1"
          : dashboardPathForRole(loggedInUser.role),
      );
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.";
      toast.error(message);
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
            Attendance you can trust, verified by location.
          </h2>
          <p className="mt-4 text-primary-foreground/85 text-sm leading-relaxed">
            Sign in to your hospital's workspace to clock in, manage staff, and track attendance in real time.
          </p>
        </div>
        <p className="relative text-xs text-primary-foreground/70">© {new Date().getFullYear()} Divine Netcare</p>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="text-base font-bold">Divine Netcare</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight">Sign in to your workspace</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Enter your hospital ID and account details below.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="hospitalSlug">Hospital ID</Label>
              <Input
                id="hospitalSlug"
                placeholder="e.g. divine-netcare"
                value={hospitalSlug}
                onChange={(e) => setHospitalSlug(e.target.value)}
                autoCapitalize="none"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" placeholder="you@hospital.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-xs font-semibold text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <PasswordInput id="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Sign in <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Staff accounts are created by your hospital's admin — contact them if you don't have one yet.
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            First time here?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">Register your hospital</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

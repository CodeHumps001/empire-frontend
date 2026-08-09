"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ShieldCheck, CornerDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/shared/password-input";
import { BrandLogo } from "@/components/shared/brand-logo";
import { useAuth } from "@/lib/auth-context";
import { dashboardPathForRole, profilePathForRole } from "@/lib/roles";
import { ApiClientError } from "@/lib/api";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { login, user } = useAuth();

  const [hospitalSlug, setHospitalSlug] = useState(
    params.get("hospital") ?? "",
  );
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
  }, [user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const loggedInUser = await login(
        hospitalSlug.trim().toLowerCase(),
        email.trim().toLowerCase(),
        password,
      );
      toast.success("Welcome back to Presenza!");
      router.replace(
        loggedInUser.mustChangePassword
          ? profilePathForRole(loggedInUser.role) + "?forcePasswordChange=1"
          : dashboardPathForRole(loggedInUser.role),
      );
    } catch (err) {
      const message =
        err instanceof ApiClientError
          ? err.message
          : "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* ========================================================= */}
      {/* PART 1: LEFT BRANDING CANVAS                              */}
      {/* ========================================================= */}
      <div className="hidden lg:flex relative flex-col justify-between bg-gradient-to-br from-[#FF5A5F] via-[#FF6B6B] to-[#FF7E67] p-12 text-white overflow-hidden shadow-2xl shadow-[#FF5A5F]/20">
        {/* Ambient Glows */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/20 blur-3xl animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-[-10%] -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-pulse duration-[8000ms]" />

        {/* Logo Section */}
        <Link
          href="/"
          className="relative inline-flex items-center group w-fit"
        >
          <BrandLogo />
        </Link>

        {/* Informative Value Cards */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring" }}
          className="relative max-w-md space-y-6"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-sm">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight text-balance leading-tight">
              Attendance you can trust, verified by location.
            </h2>
            <p className="text-white/85 text-sm leading-relaxed font-medium">
              Sign in to your team&apos;s isolated workspace dashboard to safely
              log shifts, manage live personnel rosters, and export beautiful
              data logs instantly.
            </p>
          </div>

          <div className="flex gap-2 items-start bg-neutral-950/10 border border-white/5 p-3.5 rounded-xl backdrop-blur-sm">
            <CornerDownRight className="h-4 w-4 shrink-0 text-white/60 mt-0.5" />
            <span className="text-xs text-white/80 font-medium leading-relaxed">
              Every facility functions within its own sandboxed database
              environment, guaranteeing full compliance.
            </span>
          </div>
        </motion.div>

        <p className="relative text-xs font-semibold text-white/60">
          © {new Date().getFullYear()} Presenza. All rights reserved.
        </p>
      </div>

      {/* ========================================================= */}
      {/* FORM WRAPPER (CONTINUED IN PART 2...)                     */}
      {/* ========================================================= */}
      {/* ========================================================= */}
      {/* PART 2: RIGHT INPUT FORM MODULE                           */}
      {/* ========================================================= */}
      <div className="flex items-center justify-center p-6 sm:p-10 bg-neutral-50/30">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="w-full max-w-sm"
        >
          {/* Mobile Only Header Logo Display Node */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <BrandLogo size={32} />
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
            Sign in to your workspace
          </h1>
          <p className="mt-2 text-sm font-medium text-neutral-500">
            Enter your assigned Workspace ID and account credentials.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Field 1: Workspace Route Slug Anchor */}
            <div className="space-y-1.5">
              <Label
                htmlFor="hospitalSlug"
                className="font-bold text-neutral-700 text-xs"
              >
                Workspace ID
              </Label>
              <Input
                id="hospitalSlug"
                placeholder="e.g. st-marys-clinic"
                value={hospitalSlug}
                onChange={(e) => setHospitalSlug(e.target.value)}
                autoCapitalize="none"
                className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                required
              />
            </div>

            {/* Field 2: Target Member Email Address */}
            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="font-bold text-neutral-700 text-xs"
              >
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="name@facility.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                required
              />
            </div>

            {/* Field 3: Target Secure User Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="font-bold text-neutral-700 text-xs"
                >
                  Password
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-bold text-[#FF5A5F] hover:text-[#FF444A] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <PasswordInput
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                required
              />
            </div>

            {/* Primary Secure Action Trigger */}
            <div className="pt-2">
              <Button
                type="submit"
                className="w-full bg-[#FF5A5F] hover:bg-[#FF444A] text-white font-bold rounded-xl h-11 shadow-sm transition-all duration-200"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-1.5">
                    Sign in to workspace <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </div>
          </form>

          {/* Context Advisory Subtext Area */}
          <div className="mt-8 pt-6 border-t border-neutral-100 space-y-2.5 text-center">
            <p className="text-xs font-medium text-neutral-400 max-w-[280px] mx-auto leading-relaxed">
              Staff accounts are provisioned exclusively by system
              administrators. Contact your manager if you require credentials.
            </p>
            <p className="text-xs font-bold text-neutral-500">
              Registering a brand new facility?{" "}
              <Link
                href="/register"
                className="text-[#FF5A5F] hover:text-[#FF444A] transition-colors"
              >
                Create account
              </Link>
            </p>
          </div>
        </motion.div>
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

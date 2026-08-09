"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  MailCheck,
  ShieldCheck,
  CornerDownRight,
  CheckCircle2,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/shared/password-input";
import { useAuth } from "@/lib/auth-context";
import { ApiClientError } from "@/lib/api";

export default function RegisterPage() {
  const { registerHospital } = useAuth();

  // Track the current step index (0 = Workspace Details, 1 = Admin Credentials)
  const [currentStep, setCurrentStep] = useState(0);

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
  const [submitted, setSubmitted] = useState<{
    hospitalName: string;
    adminEmail: string;
  } | null>(null);

  // Multi-step validation navigator
  const nextStep = () => {
    if (!form.hospitalName.trim()) {
      toast.error("Please provide your organization's name to continue.");
      return;
    }
    setCurrentStep(1);
  };

  const prevStep = () => setCurrentStep(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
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
      setSubmitted({
        hospitalName: result.hospital.name,
        adminEmail: result.adminEmail,
      });
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* ========================================================= */}
      {/* LEFT PANEL: PREMIUM CORAL CANVAS BRANDING                 */}
      {/* ========================================================= */}
      <div className="hidden lg:flex relative flex-col justify-between bg-gradient-to-br from-[#FF5A5F] via-[#FF6B6B] to-[#FF7E67] p-12 text-white overflow-hidden shadow-2xl shadow-[#FF5A5F]/20">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/20 blur-3xl animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-[-10%] -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-pulse duration-[8000ms]" />

        <Link
          href="/"
          className="relative inline-flex items-center group w-fit"
        >
          <BrandLogo />
        </Link>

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
              Set up your facility&apos;s workspace in minutes.
            </h2>
            <p className="text-white/85 text-sm leading-relaxed font-medium">
              You will get your own secure space to register staff, monitor
              geofenced attendance parameters, and export beautiful data logs
              instantly.
            </p>
          </div>

          <div className="flex gap-2 items-start bg-neutral-950/10 border border-white/5 p-3.5 rounded-xl backdrop-blur-sm">
            <CornerDownRight className="h-4 w-4 shrink-0 text-white/60 mt-0.5" />
            <span className="text-xs text-white/80 font-medium leading-relaxed">
              New registration requests undergo a quick validation protocol. We
              will email you the second your credentials are live.
            </span>
          </div>
        </motion.div>

        <p className="relative text-xs font-semibold text-white/60">
          © {new Date().getFullYear()} Presenza. All rights reserved.
        </p>
      </div>

      {/* ========================================================= */}
      {/* RIGHT PANEL: MULTI-STEP INTERACTIVE INPUT MODULE          */}
      {/* ========================================================= */}
      <div className="flex items-center justify-center p-6 sm:p-10 bg-neutral-50/30">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="w-full max-w-sm"
        >
          {/* Mobile Only Header Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <BrandLogo size={32} />
          </div>

          <Link
            href="/login"
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-bold text-neutral-500 hover:text-[#FF5A5F] transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to login
          </Link>

          {submitted ? (
            <div className="rounded-2xl border border-neutral-100 bg-white p-6 text-center shadow-xl shadow-neutral-200/50">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 border border-emerald-100 mb-4 animate-bounce">
                <MailCheck className="h-6 w-6" />
              </div>
              <h1 className="text-lg font-bold text-neutral-900 tracking-tight">
                Registration received!
              </h1>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed font-medium">
                <span className="font-bold text-neutral-800">
                  {submitted.hospitalName}
                </span>{" "}
                is pending quick verification. We are processing it right now
                and will email{" "}
                <span className="font-bold text-neutral-800">
                  {submitted.adminEmail}
                </span>{" "}
                the moment your access links go live.
              </p>
              <Button
                variant="outline"
                className="mt-6 w-full rounded-xl border-neutral-200"
                asChild
              >
                <Link href="/login">Back to login</Link>
              </Button>
            </div>
          ) : (
            <>
              {/* CONTINUED IN PART 2: STEP INDICATORS AND CONDITIONAL STEP VIEWS */}
              {/* Step Progress Bar Indicator */}
              <div className="flex items-center gap-2 mb-6">
                {[0, 1].map((stepIndex) => (
                  <div
                    key={stepIndex}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                      currentStep >= stepIndex
                        ? "bg-[#FF5A5F]"
                        : "bg-neutral-200"
                    }`}
                  />
                ))}
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
                {currentStep === 0
                  ? "Register your facility"
                  : "Create admin credentials"}
              </h1>
              <p className="mt-2 text-sm font-medium text-neutral-500">
                {currentStep === 0
                  ? "Let's start by gathering a few key details about your organization workspace."
                  : "Now, let's configure your primary master administrative profile details."}
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <AnimatePresence mode="wait">
                  {currentStep === 0 ? (
                    /* STEP 1: ORGANIZATION / WORKSPACE DETAILS */
                    <motion.div
                      key="step-workspace"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A5F]">
                        Step 1 of 2: Workspace details
                      </p>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="hospitalName"
                          className="font-bold text-neutral-700 text-xs"
                        >
                          Organization Name
                        </Label>
                        <Input
                          id="hospitalName"
                          placeholder="e.g. St. Mary's Clinic"
                          value={form.hospitalName}
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              hospitalName: e.target.value,
                            }))
                          }
                          className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="address"
                          className="font-bold text-neutral-700 text-xs"
                        >
                          Address (optional)
                        </Label>
                        <Input
                          id="address"
                          placeholder="City, region, country"
                          value={form.address}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, address: e.target.value }))
                          }
                          className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                        />
                      </div>

                      <div className="pt-2">
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="w-full bg-[#FF5A5F] hover:bg-[#FF444A] text-white font-bold rounded-xl h-11 shadow-sm transition-all duration-200 flex items-center justify-center gap-1.5"
                        >
                          Continue to profile <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    /* STEP 2 WILL BE RENDERED HERE IN PART 2B */
                    /* STEP 2: MASTER ADMIN PROFILE CREDENTIALS */
                    <motion.div
                      key="step-admin"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A5F]">
                        Step 2 of 2: Admin accounts
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="firstName"
                            className="font-bold text-neutral-700 text-xs"
                          >
                            First name
                          </Label>
                          <Input
                            id="firstName"
                            value={form.firstName}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                firstName: e.target.value,
                              }))
                            }
                            className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="lastName"
                            className="font-bold text-neutral-700 text-xs"
                          >
                            Last name
                          </Label>
                          <Input
                            id="lastName"
                            value={form.lastName}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                lastName: e.target.value,
                              }))
                            }
                            className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                            required
                          />
                        </div>
                      </div>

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
                          value={form.email}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, email: e.target.value }))
                          }
                          className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="phone"
                          className="font-bold text-neutral-700 text-xs"
                        >
                          Phone (optional)
                        </Label>
                        <Input
                          id="phone"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, phone: e.target.value }))
                          }
                          className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="password"
                            className="font-bold text-neutral-700 text-xs"
                          >
                            Password
                          </Label>
                          <PasswordInput
                            id="password"
                            placeholder="Min 8 chars"
                            value={form.password}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                password: e.target.value,
                              }))
                            }
                            className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                            minLength={8}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="confirmPassword"
                            className="font-bold text-neutral-700 text-xs"
                          >
                            Confirm
                          </Label>
                          <PasswordInput
                            id="confirmPassword"
                            placeholder="••••••••"
                            value={form.confirmPassword}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                confirmPassword: e.target.value,
                              }))
                            }
                            className="rounded-xl border-neutral-200 bg-white focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                            minLength={8}
                            required
                          />
                        </div>
                      </div>

                      {/* Navigation Actions Array */}
                      <div className="flex items-center gap-3 pt-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={prevStep}
                          className="rounded-xl border-neutral-200 font-bold"
                          disabled={loading}
                        >
                          Back
                        </Button>

                        <Button
                          type="submit"
                          className="flex-1 bg-[#FF5A5F] hover:bg-[#FF444A] text-white font-bold rounded-xl h-11 shadow-sm transition-all duration-200"
                          disabled={loading}
                        >
                          {loading ? (
                            <div className="flex items-center justify-center gap-2">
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
                              <span>Creating workspace...</span>
                            </div>
                          ) : (
                            <span className="flex items-center justify-center gap-1.5">
                              Complete setup <ArrowRight className="h-4 w-4" />
                            </span>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              {/* Navigation Reminders */}
              <p className="mt-8 text-center text-xs font-bold text-neutral-500">
                Already have a workspace configuration?{" "}
                <Link
                  href="/login"
                  className="text-[#FF5A5F] hover:text-[#FF444A] transition-colors"
                >
                  Log in here
                </Link>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

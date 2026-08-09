"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, MailCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiClientError } from "@/lib/api";

// TypeScript variants configuration explicitly cast as literal presets
const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
} as const;

export default function ForgotPasswordPage() {
  const [hospitalSlug, setHospitalSlug] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  // Form submission handler
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(
        "/auth/forgot-password",
        {
          hospitalSlug: hospitalSlug.trim().toLowerCase(),
          email: email.trim().toLowerCase(),
        },
        { auth: false },
      );
      setSent(true);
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
    <div className="min-h-screen flex items-center justify-center p-6 bg-neutral-50/50 relative overflow-hidden">
      {/* Visual Ambient Back-glow Orbs */}
      <div className="absolute top-[-10%] right-[-10%] h-96 w-96 rounded-full bg-[#FF5A5F]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] h-96 w-96 rounded-full bg-[#FF7E67]/5 blur-3xl pointer-events-none" />

      <motion.div
        className="w-full max-w-sm relative z-10"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Back Link Component */}
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-500 hover:text-[#FF5A5F] transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />{" "}
          Back to login
        </Link>

        {/* Brand App Logo */}
        <div className="flex items-center gap-2.5 mb-6 justify-center lg:justify-start">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#FF5A5F] to-[#FF7E67] text-white shadow-sm shadow-[#FF5A5F]/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-base font-extrabold tracking-tight text-neutral-800">
            Presenza
          </span>
        </div>

        <AnimatePresence mode="wait">
          {sent ? (
            /* PART 1 BOUNDARY REACHED: COMPANION MAIL CARD OR FORM CONTINUES IN PART 2 */
            /* A: Secure Email Sent Feedback State */
            <motion.div
              key="mail-sent-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-neutral-100 bg-white p-6 text-center shadow-xl shadow-neutral-200/50"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 border border-emerald-100 mb-4 animate-bounce">
                <MailCheck className="h-6 w-6" />
              </div>
              <h1 className="text-lg font-bold text-neutral-900 tracking-tight">
                Check your email
              </h1>
              <p className="mt-2 text-sm font-medium text-neutral-500 leading-relaxed">
                If an active account exists for{" "}
                <span className="font-bold text-neutral-800">{email}</span>, a
                secure recovery route has been dispatched. The reset connection
                expires safely in 30 minutes.
              </p>
              <Button
                variant="outline"
                className="mt-6 w-full rounded-xl border-neutral-200 font-bold"
                asChild
              >
                <Link href="/login">Return to login portal</Link>
              </Button>
            </motion.div>
          ) : (
            /* B: Recovery Parameter Intake Form Step */
            <motion.div
              key="forgot-inputs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
                Reset your password
              </h1>
              <p className="mt-2 text-sm font-medium text-neutral-500">
                Provide your assigned Workspace ID and email, and we will send
                you a secure verification link.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4.5">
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
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F] bg-white h-10"
                    required
                  />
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
                    placeholder="you@facility.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F] bg-white h-10"
                    required
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    className="w-full bg-[#FF5A5F] hover:bg-[#FF444A] text-white font-bold rounded-xl h-11 shadow-sm transition-all duration-200"
                    size="lg"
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
                        <span>Dispatching request...</span>
                      </div>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        Send reset link <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

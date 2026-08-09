"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/shared/password-input";
import { api, ApiClientError } from "@/lib/api";

// TypeScript variants casting layout values explicitly to prevent compilation line warnings
const formVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
} as const;

function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  // Form submission handler
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("New confirmation passwords do not match.");
      return;
    }
    if (!token) {
      toast.error("Security verification link is missing or expired.");
      return;
    }
    setLoading(true);
    try {
      await api.post(
        "/auth/reset-password",
        { token, password },
        { auth: false },
      );
      setDone(true);
      setTimeout(() => router.replace("/login"), 2500);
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
        variants={formVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Dynamic Logo Section Header */}
        <div className="flex items-center gap-2.5 mb-10 justify-center lg:justify-start">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#FF5A5F] to-[#FF7E67] text-white shadow-sm shadow-[#FF5A5F]/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-base font-extrabold tracking-tight text-neutral-800">
            Presenza
          </span>
        </div>

        <AnimatePresence mode="wait">
          {done ? (
            /* PART 1 BOUNDARY REACHED: COMPANION SUCCESS VIEW OR FORMS RESUME IN PART 2 */
            /* A: Secure Redirect Success Card State */
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-neutral-100 bg-white p-6 text-center shadow-xl shadow-neutral-100/80"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 border border-emerald-100 mb-4 animate-bounce">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h1 className="text-lg font-bold text-neutral-900 tracking-tight">
                Password Reset Complete
              </h1>
              <p className="mt-2 text-sm font-medium text-neutral-500 leading-relaxed">
                Your new credentials are safe. Redirecting you to the login
                screen...
              </p>
            </motion.div>
          ) : (
            /* B: Interactive Input Form Fields Step */
            <motion.div
              key="password-inputs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
                Set a new password
              </h1>
              <p className="mt-2 text-sm font-medium text-neutral-500">
                Choose a strong, unique password configuration you haven&apos;t
                used before.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4.5">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="password"
                    className="font-bold text-neutral-700 text-xs"
                  >
                    New password
                  </Label>
                  <PasswordInput
                    id="password"
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                    minLength={8}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="confirmPassword"
                    className="font-bold text-neutral-700 text-xs"
                  >
                    Confirm new password
                  </Label>
                  <PasswordInput
                    id="confirmPassword"
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]"
                    minLength={8}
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
                        <span>Updating credentials...</span>
                      </div>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        Reset password <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </Button>
                </div>
              </form>

              <p className="mt-8 text-center text-xs font-bold text-neutral-500">
                <Link
                  href="/login"
                  className="text-[#FF5A5F] hover:text-[#FF444A] transition-colors"
                >
                  Back to login
                </Link>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}

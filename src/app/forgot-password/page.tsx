"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, HeartPulse, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { ApiClientError } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [hospitalSlug, setHospitalSlug] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { hospitalSlug: hospitalSlug.trim().toLowerCase(), email: email.trim().toLowerCase() }, { auth: false });
      setSent(true);
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-orange-50/40">
      <div className="w-full max-w-sm">
        <Link href="/login" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to login
        </Link>

        <div className="flex items-center gap-2 mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HeartPulse className="h-5 w-5" />
          </div>
          <span className="text-base font-bold">Divine Netcare</span>
        </div>

        {sent ? (
          <div className="rounded-2xl border border-border bg-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success mb-4">
              <MailCheck className="h-6 w-6" />
            </div>
            <h1 className="text-lg font-bold">Check your email</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              If an account exists for <span className="font-medium text-foreground">{email}</span>, a password reset link is on its way. It expires in 30 minutes.
            </p>
            <Button variant="outline" className="mt-6 w-full" asChild>
              <Link href="/login">Return to login</Link>
            </Button>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Enter your hospital ID and email, and we'll send you a secure reset link.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="hospitalSlug">Hospital ID</Label>
                <Input id="hospitalSlug" placeholder="e.g. divine-netcare" value={hospitalSlug} onChange={(e) => setHospitalSlug(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="you@hospital.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full" size="lg" loading={loading}>
                Send reset link
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

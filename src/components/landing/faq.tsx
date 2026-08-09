"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Can multiple hospitals use the same system?",
    a: "Yes. Divine Netcare is multi-tenant — each hospital gets its own isolated workspace, staff list, location settings, and attendance records, all under one platform.",
  },
  {
    q: "How does location-verified clock-in work?",
    a: "When staff tap Clock In, their device shares its GPS coordinates. The server calculates the distance to the hospital's registered location using the Haversine formula and only accepts the clock-in if they're within the configured radius.",
  },
  {
    q: "Can staff register themselves?",
    a: "No — accounts are created only by hospital admins from the dashboard. This keeps staff lists accurate and prevents unauthorized sign-ups. New staff get a temporary password by email and set their own on first login.",
  },
  {
    q: "What if a staff member forgets their password?",
    a: "They can use Forgot Password on the login screen to receive a secure, single-use reset link by email, valid for 30 minutes.",
  },
  {
    q: "Can I export attendance for a specific date range?",
    a: "Yes — admins can export CSV reports for a day, week, month, year, or a fully custom date range, optionally filtered to a specific staff member.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-orange-50/60 py-20 sm:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">FAQ</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-balance">Frequently asked questions</h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl border border-border bg-white overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold">{f.q}</span>
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open === i && "rotate-180")} />
              </button>
              {open === i && <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

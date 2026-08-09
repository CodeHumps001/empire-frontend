"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Can multiple hospitals or branches use the same system?",
    a: "Yes! Presenza is built with complete workspace isolation. Each branch or hospital gets its own completely private area, staff directory, location parameters, and shift logs—completely separate from anyone else.",
  },
  {
    q: "How does the location verification actually work?",
    a: "When a team member taps 'Clock In' on their phone, Presenza securely cross-checks their device's GPS coordinates against your facility's registered radius. If they are within your custom boundary (e.g., 150 meters), the shift log is instantly approved.",
  },
  {
    q: "Can staff members create their own accounts?",
    a: "To keep your records secure and accurate, open registration is disabled. Workspace administrators add staff directly from the dashboard. New hires automatically receive a secure temporary password via email to set up their account.",
  },
  {
    q: "What happens if someone loses or forgets their password?",
    a: "No problem at all. They can simply tap 'Forgot Password' on the login portal to trigger a secure, single-use reset link sent straight to their inbox, valid safely for 30 minutes.",
  },
  {
    q: "Can I extract data for a custom date range?",
    a: "Absolutely. Admins can pull tailored attendance data by the day, week, month, or any specific custom date range. You can export clean, payroll-ready CSV sheets globally or filter them down to a single employee.",
  },
];

export function Faq() {
  // Track open state index safely
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#FF5A5F]/5 py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Decorative background orbs to anchor the bottom section */}
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#FF7E67]/10 blur-3xl pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF5A5F] bg-[#FF5A5F]/10 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5" />
            Support
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-neutral-900 text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-neutral-500">
            Have questions about getting your facility set up? We have got you
            covered.
          </p>
        </div>

        {/* Animated Accordion Stack */}
        <div className="mx-auto max-w-2xl space-y-3.5">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, type: "spring", stiffness: 100 }}
                className={cn(
                  "rounded-2xl border bg-white overflow-hidden transition-all duration-300",
                  isOpen
                    ? "border-[#FF5A5F]/20 shadow-md shadow-[#FF5A5F]/5"
                    : "border-neutral-100 shadow-sm hover:border-neutral-200",
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left group"
                >
                  <span
                    className={cn(
                      "text-sm font-bold tracking-tight text-neutral-800 transition-colors duration-200",
                      isOpen
                        ? "text-[#FF5A5F]"
                        : "group-hover:text-neutral-900",
                    )}
                  >
                    {f.q}
                  </span>

                  <div
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-300",
                      isOpen
                        ? "bg-[#FF5A5F]/10 text-[#FF5A5F]"
                        : "bg-neutral-50 text-neutral-400 group-hover:bg-neutral-100",
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </div>
                </button>

                {/* Smooth Animated Height Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 text-sm text-neutral-500 leading-relaxed font-medium border-t border-neutral-50/50 pt-2">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

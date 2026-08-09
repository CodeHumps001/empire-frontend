"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container px-4 mx-auto">
        {/* Main Banner Card Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF5A5F] via-[#FF6B6B] to-[#FF7E67] px-6 py-16 text-center sm:px-16 shadow-xl shadow-[#FF5A5F]/15"
        >
          {/* Elite Ambient Micro-Glow Rings */}
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/20 blur-3xl animate-pulse duration-[6000ms]" />
          <div className="absolute -bottom-32 -left-12 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-pulse duration-[8000ms]" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            {/* Friendly Accent Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-bold text-white tracking-wide border border-white/10">
              <Sparkles className="h-3.5 w-3.5" />
              Start for free today
            </div>

            {/* High-Converting Heading */}
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance leading-[1.15]">
              Ready to modernize attendance at your facility?
            </h2>

            {/* Actionable Subtext */}
            <p className="text-base text-white/90 max-w-xl mx-auto font-medium leading-relaxed">
              Launch your private workspace, onboard your core staff, and start
              tracking automated, location-verified shifts immediately. No
              hidden setup fees.
            </p>

            {/* Tactile Button Wrapper */}
            <div className="pt-4">
              <motion.div
                className="inline-block"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-[#FF5A5F] hover:bg-neutral-50 rounded-xl px-8 font-bold shadow-md shadow-neutral-900/10 transition-colors duration-200"
                  asChild
                >
                  <Link href="/register" className="flex items-center gap-2">
                    Create your workspace <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            {/* Friction Remover Text */}
            <p className="text-xs text-white/70 font-semibold tracking-wide">
              No physical scanners or biometric hardware required.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

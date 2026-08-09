"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Users,
  FileSpreadsheet,
  ShieldCheck,
  KeyRound,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: "geofence",
    icon: MapPin,
    title: "Pinpoint geofencing",
    desc: "Staff can only clock in when they are physically within your facility's radius. Real-time location calculations ensure total accuracy with zero guesswork.",
    badge: "99.9% Location Accuracy",
  },
  {
    id: "rosters",
    icon: Users,
    title: "Admin-managed rosters",
    desc: "Keep your workspace secure with controlled sign-ups. Add new team members directly from your dashboard and invite them instantly via email.",
    badge: "Secure Access Only",
  },
  {
    id: "reports",
    icon: FileSpreadsheet,
    title: "One-click reports",
    desc: "Export beautiful attendance sheets by day, week, month, or custom ranges instantly. Get clean, payroll-ready files without fighting spreadsheet formulas.",
    badge: "CSV / Excel Export",
  },
  {
    id: "workspaces",
    icon: Building2,
    title: "Private workspaces",
    desc: "Manage multiple branches or buildings effortlessly. Every single hospital workspace operates inside its own isolated database for maximum security.",
    badge: "Multi-branch Ready",
  },
];

export function Features() {
  // Track active feature to dynamically update visual elements or highlights
  const [activeId, setActiveId] = useState("geofence");

  return (
    <section
      id="features"
      className="bg-neutral-50/50 py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Premium Backlight Orbs */}
      <div className="absolute top-0 right-1/4 h-[400px] w-[400px] rounded-full bg-[#FF5A5F]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-[#FF7E67]/5 blur-[120px] pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 lg:mb-24">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-[#FF5A5F] bg-[#FF5A5F]/5 px-3 py-1 rounded-full"
          >
            Everything you need
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-neutral-900 text-balance"
          >
            One intuitive dashboard built for attendance
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base text-neutral-500 max-w-xl mx-auto"
          >
            Purpose-built for medical centers that need reliable,
            location-verified shift logs without expensive physical biometric
            hardware.
          </motion.p>
        </div>

        {/* Premium Grid Split: Left Image Deck, Right Feature Accents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Premium Interface Visual Sticky Deck */}
          <div className="lg:col-span-6 order-last lg:order-first">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-xl shadow-neutral-200/60 border border-neutral-100 overflow-hidden group"
            >
              {/* Minimal Top Window Bar for App Feeling */}
              <div className="flex items-center gap-1.5 pb-3 px-2 border-b border-neutral-100 mb-3">
                <div className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                <div className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                <div className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                <div className="h-3 w-32 bg-neutral-50 rounded ml-2 border border-neutral-100" />
              </div>

              {/* Dynamic Showcase Viewport Container */}
              <div className="relative aspect-[4/3] rounded-2xl bg-neutral-50 overflow-hidden border border-neutral-100">
                <Image
                  src="/dashboard-mockup.png" // Plug your dashboard preview panel here
                  alt="Presenza feature workspace control layer preview"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />

                {/* Interactive Dynamic Overlay Badge based on hovered state */}
                <div className="absolute top-4 right-4 bg-neutral-900/90 backdrop-blur-md text-white text-xs font-bold py-1.5 px-3 rounded-full shadow-lg border border-white/10 flex items-center gap-1.5 transition-all duration-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FF5A5F]" />
                  <span>{features.find((f) => f.id === activeId)?.badge}</span>
                </div>

                {/* Stylized UI element representation inside the mock view frame */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md border border-white/40 p-4 rounded-xl shadow-xl flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="h-3 w-20 bg-neutral-800 rounded" />
                    <div className="h-2.5 w-36 bg-neutral-500 rounded" />
                  </div>
                  <div className="h-7 w-20 bg-[#FF5A5F] rounded-lg shadow-md shadow-[#FF5A5F]/20" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: High-Utility Interactive Layout Text Blocks */}
          <div className="lg:col-span-6 space-y-4">
            {features.map((f) => {
              const isActive = activeId === f.id;
              return (
                <motion.div
                  key={f.id}
                  onMouseEnter={() => setActiveId(f.id)}
                  onClick={() => setActiveId(f.id)}
                  className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? "bg-white border-[#FF5A5F]/30 shadow-md shadow-[#FF5A5F]/5"
                      : "bg-transparent border-transparent hover:bg-white/50 hover:border-neutral-200"
                  }`}
                  layout
                >
                  {/* Left Accent indicator for active highlight */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF5A5F]"
                    />
                  )}

                  <div className="flex gap-4 items-start">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-tr from-[#FF5A5F] to-[#FF7E67] text-white shadow-md shadow-[#FF5A5F]/20"
                          : "bg-white text-[#FF5A5F] border border-neutral-100 shadow-sm"
                      }`}
                    >
                      <f.icon className="h-5 w-5" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-neutral-800 tracking-tight">
                        {f.title}
                      </h3>
                      <p className="text-sm text-neutral-500 leading-relaxed font-medium">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

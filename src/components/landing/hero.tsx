"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Clock,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Add "as const" at the very end of your object definition
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
} as const; // 👈 Locks literal types for TypeScript compliance

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring", // 👈 Now typed correctly as the literal "spring" instead of a generic string
      stiffness: 100,
      damping: 15,
    },
  },
} as const; // 👈 Locks literal types for TypeScript compliance

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white min-h-[90vh] flex items-center">
      {/* Background Grids & Orbs */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)] opacity-30" />
      <div className="absolute top-10 left-1/4 h-[400px] w-[400px] rounded-full bg-[#FF5A5F]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 h-[300px] w-[300px] rounded-full bg-[#FF7E67]/10 blur-[80px] pointer-events-none" />

      <motion.div
        className="container relative py-20 lg:py-28 px-4 mx-auto z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT SIDE: Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 max-w-2xl mx-auto lg:mx-0">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF5A5F]/20 bg-[#FF5A5F]/5 px-4 py-1.5 text-xs font-semibold text-[#FF5A5F]"
            >
              <Building2 className="h-3.5 w-3.5" />
              Loved by modern clinics & hospitals
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-tight text-neutral-900 text-balance sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Staff attendance,{" "}
              <span className="bg-gradient-to-r from-[#FF5A5F] to-[#FF7E67] bg-clip-text text-transparent">
                verified by location
              </span>
              , not guesswork
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base text-neutral-600 sm:text-lg"
            >
              Presenza gives your healthcare facility its own beautifully
              private workspace. Onboard your staff effortlessly, manage
              geofenced check-ins, and track shifts instantly—without the messy
              spreadsheets.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-3.5 pt-2"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  className="bg-[#FF5A5F] hover:bg-[#FF444A] text-white rounded-xl px-7 shadow-md shadow-[#FF5A5F]/10 w-full"
                  asChild
                >
                  <Link href="/register" className="flex items-center gap-2">
                    Get started for free <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-neutral-200 text-neutral-700 hover:bg-neutral-50 w-full"
                  asChild
                >
                  <a href="#how-it-works">See how it works</a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Micro Feature Grid on the Left */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-100"
            >
              {[
                { label: "150m Geofence", icon: MapPin },
                { label: "Live Shift Tracking", icon: Clock },
                { label: "Fully Isolated Spaces", icon: ShieldCheck },
              ].map((feat) => (
                <div
                  key={feat.label}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1"
                >
                  <feat.icon className="h-4 w-4 text-[#FF5A5F]" />
                  <span className="text-xs font-semibold text-neutral-700 mt-1">
                    {feat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT SIDE: Interactive Modern App Images / Mockups */}
          <div className="lg:col-span-5 relative w-full h-[450px] sm:h-[500px] flex items-center justify-center">
            {/* Asset 1: Main Web/Admin Dashboard Mockup (Floating Base) */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 60 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="absolute w-[85%] sm:w-[95%] left-0 top-6 rounded-2xl border border-neutral-100 bg-white p-2 shadow-2xl shadow-[#FF5A5F]/10 overflow-hidden z-10"
            >
              <div className="relative aspect-[30/16] bg-neutral-50 rounded-xl overflow-hidden">
                <Image
                  src="/dashboard-mockup.png" // Replace with your admin platform screenshot
                  alt="Presenza Admin Workspace Analytics Dashboard View"
                  // fill
                  width={450}
                  height={500}
                  className="object-cover"
                  priority
                />
                {/* Fallback visual state if image is loading or missing */}
                {/* <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-[#FF5A5F]/5 p-6 flex flex-col justify-between pointer-events-none opacity-90">
                  <div className="h-4 w-28 bg-neutral-200 rounded animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-8 w-full bg-neutral-100 rounded animate-pulse" />
                    <div className="h-24 w-full bg-[#FF5A5F]/5 border border-[#FF5A5F]/10 rounded-xl" />
                  </div>
                </div> */}
              </div>
            </motion.div>

            {/* Asset 2: Mobile Clock-In UI (Overlaying the Main Mockup) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
              whileHover={{ scale: 1.04, y: -10, rotate: 2 }}
              className="absolute w-[40%] max-w-[180px] right-2 bottom-4 rounded-3xl border border-neutral-100 bg-white p-2.5 shadow-2xl shadow-neutral-900/10 z-20"
            >
              <div className="relative aspect-[9/19] bg-neutral-900 rounded-[22px] overflow-hidden p-1.5 text-white flex flex-col justify-between">
                <Image
                  src="/mobile-clockin.png" // Replace with your employee mobile screenshot
                  alt="Presenza Employee Geofenced Attendance Clock In View"
                  fill
                  className="object-cover rounded-[20px]"
                />
                {/* Fallback interactive UI visual state */}
                {/* <div className="absolute inset-0 bg-neutral-950 p-4 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between items-center text-[10px] opacity-60">
                    <span>9:41 AM</span>
                    <div className="h-2 w-8 bg-white/20 rounded-full" />
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center py-2">
                    <div className="h-10 w-10 rounded-full bg-[#FF5A5F] flex items-center justify-center shadow-lg shadow-[#FF5A5F]/40">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-[11px] font-bold">
                      Tap to Check-In
                    </span>
                    <span className="text-[8px] opacity-50">
                      St. Mary's Zone Verified
                    </span>
                  </div>
                  <div className="h-1 w-16 bg-white/30 rounded-full mx-auto" />
                </div> */}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import { UserPlus, MapPin, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: UserPlus,
    title: "Onboard your team",
    desc: "Add staff directly from your manager dashboard. They instantly receive a welcome email with secure credentials to log into their private workspace.",
  },
  {
    icon: MapPin,
    title: "Staff clock in on-site",
    desc: "Upon arriving at the facility, staff tap a single button to clock in. Presenza instantly cross-checks their location to confirm they are safely on-site.",
  },
  {
    icon: BarChart3,
    title: "Review & export reports",
    desc: "View real-time attendance dashboards, filter by specific team members or dates, and download clean, payroll-ready CSV files in seconds.",
  },
];

// Orchestrated staggering variables for the layout structure
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
} as const;

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 14 },
  },
} as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Subtle aesthetic backdrop grid to keep pages consistent */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)] opacity-10 pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-[#FF5A5F] bg-[#FF5A5F]/5 px-3 py-1 rounded-full"
          >
            Simple by design
          </motion.span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-neutral-900 text-balance">
            Setting up takes less than five minutes
          </h2>
          <p className="mt-3 text-base text-neutral-500 max-w-lg mx-auto">
            Say goodbye to expensive physical scanners. Presenza streamlines
            your workflow in three seamless steps.
          </p>
        </div>

        {/* Dynamic Connected Steps Grid Layout */}
        <motion.div
          className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* DESKTOP CONNECTING LINE ASSEMBLY: Draws a beautiful line across steps */}
          <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-neutral-100 z-0" />

          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              variants={stepVariants}
              className="relative text-center md:text-left group z-10"
            >
              {/* Animated Floating Icon Container */}
              <div className="mx-auto md:mx-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#FF5A5F] to-[#FF7E67] text-white shadow-lg shadow-[#FF5A5F]/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-[#FF5A5F]/30">
                <s.icon className="h-6 w-6" />
              </div>

              {/* Step Counter Indicator */}
              <span className="mt-5 block text-xs font-bold tracking-wider text-[#FF5A5F]">
                STEP 0{i + 1}
              </span>

              {/* Step Title */}
              <h3 className="mt-1 text-lg font-bold text-neutral-800 tracking-tight transition-colors duration-200 group-hover:text-neutral-900">
                {s.title}
              </h3>

              {/* Step Description */}
              <p className="mt-2.5 text-sm text-neutral-500 leading-relaxed font-medium">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

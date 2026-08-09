"use client";

import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200/80 bg-neutral-50/30 py-14 px-6 text-center max-w-xl mx-auto"
    >
      {/* Premium Coral Icon Pod */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF5A5F]/10 text-[#FF5A5F] mb-4.5 shadow-sm shadow-[#FF5A5F]/5">
        <Icon className="h-5 w-5" />
      </div>

      {/* Crisp Main Heading */}
      <h3 className="text-base font-bold text-neutral-800 tracking-tight">
        {title}
      </h3>

      {/* Supportive Explanatory Copy */}
      {description && (
        <p className="mt-2 max-w-xs text-sm text-neutral-400 font-medium leading-relaxed">
          {description}
        </p>
      )}

      {/* Conditional Primary Action Hooks */}
      {action && (
        <motion.div
          className="mt-5.5"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {action}
        </motion.div>
      )}
    </motion.div>
  );
}

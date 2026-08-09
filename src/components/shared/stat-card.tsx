"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: "primary" | "success" | "muted";
  hint?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = "primary",
  hint,
}: StatCardProps) {
  // Mapping custom premium palettes with matching visual anchor halos
  const accentClasses = {
    primary:
      "bg-[#FF5A5F]/10 text-[#FF5A5F] border border-[#FF5A5F]/5 shadow-sm shadow-[#FF5A5F]/5",
    success:
      "bg-emerald-50 text-emerald-500 border border-emerald-100/50 shadow-sm shadow-emerald-50",
    muted: "bg-neutral-50 border border-neutral-100 text-neutral-400",
  } as const;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="w-full"
    >
      <Card className="rounded-2xl border border-neutral-100 bg-white shadow-sm shadow-neutral-100/60 overflow-hidden group">
        <CardContent className="flex items-center gap-4 p-5">
          {/* High-Tactile Icon Wrapper pod */}
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
              accentClasses[accent],
            )}
          >
            <Icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
          </div>

          {/* Core Structured Numeric Content layout */}
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              {label}
            </p>
            <p className="text-2xl font-extrabold tracking-tight text-neutral-800 tabular-nums">
              {value}
            </p>
            {hint && (
              <p className="text-[11px] font-medium text-neutral-400 leading-none truncate max-w-[180px]">
                {hint}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

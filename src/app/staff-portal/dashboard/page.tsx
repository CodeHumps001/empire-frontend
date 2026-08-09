"use client";

import { useEffect, useState, useCallback } from "react";
import {
  LogIn,
  LogOut,
  MapPin,
  CheckCircle2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiClientError } from "@/lib/api";
import { AttendanceRecord } from "@/types";
import { formatTime, cn } from "@/lib/utils";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useAuth } from "@/lib/auth-context";

// Structural fade-in layout constants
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

export default function StaffDashboardPage() {
  const { user } = useAuth();
  const [record, setRecord] = useState<AttendanceRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [clockingIn, setClockingIn] = useState(false);
  const [clockingOut, setClockingOut] = useState(false);
  const { getLocation } = useGeolocation();

  // Hydration-protective live time tracking states
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  async function loadToday() {
    try {
      const res = await api.get<AttendanceRecord | null>("/attendance/today");
      setRecord(res);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Failed to load today&apos;s status",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadToday();
  }, []);

  async function handleClockIn() {
    setClockingIn(true);
    try {
      const { latitude, longitude } = await getLocation();
      const res = await api.post<AttendanceRecord>("/attendance/clock-in", {
        latitude,
        longitude,
      });
      setRecord(res);
      toast.success("Shift started successfully! Have a great day.");
    } catch (err) {
      toast.error(
        err instanceof ApiClientError || err instanceof Error
          ? err.message
          : "Failed to verify location or clock in",
      );
    } finally {
      setClockingIn(false);
    }
  }

  async function handleClockOut() {
    setClockingOut(true);
    try {
      const { latitude, longitude } = await getLocation();
      const res = await api.post<AttendanceRecord>("/attendance/clock-out", {
        latitude,
        longitude,
      });
      setRecord(res);
      toast.success("Shift ended safely—see you next time!");
    } catch (err) {
      toast.error(
        err instanceof ApiClientError || err instanceof Error
          ? err.message
          : "Failed to verify location or clock out",
      );
    } finally {
      setClockingOut(false);
    }
  }

  const greeting = !now
    ? "Welcome"
    : now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 18
        ? "Good afternoon"
        : "Good evening";

  const state: "idle" | "onShift" | "done" = !record?.clockIn
    ? "idle"
    : !record?.clockOut
      ? "onShift"
      : "done";

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Greetings Block */}
      <motion.div variants={itemVariants} className="space-y-0.5">
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
          {greeting}, {user?.firstName} 👋
        </h1>
        <p className="text-sm font-semibold text-neutral-400">
          {now?.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }) ?? "\u00A0"}
        </p>
      </motion.div>

      {/* Main Check-In Control Wrapper */}
      <motion.div variants={itemVariants}>
        {loading ? (
          <Skeleton className="h-[28rem] w-full max-w-md rounded-3xl bg-neutral-100" />
        ) : (
          /* PART 1 BOUNDARY REACHED: COMPANION RENDER EXPECTS THE CARD COMPONENT IN PART 2 */
          <Card className="max-w-md rounded-3xl border border-neutral-100 bg-white shadow-xl shadow-neutral-100/50 overflow-hidden">
            <CardContent className="p-8 sm:p-10 flex flex-col items-center text-center">
              {/* Tabular live clock reading */}
              <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 tabular-nums">
                {now
                  ? now.toLocaleTimeString("en-GB", {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })
                  : "\u00A0"}
              </p>

              {/* Dynamic Status Tags */}
              <div className="mt-3.5">
                {record?.status ? (
                  <StatusBadge status={record.status} />
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-100 bg-neutral-50 px-3 py-1 text-xs font-bold text-neutral-400">
                    Not clocked in
                  </span>
                )}
              </div>

              {/* Main Interactive Action Ring Container */}
              <div className="relative mt-10 mb-8 flex items-center justify-center">
                <ClockButton
                  state={state}
                  busy={clockingIn || clockingOut}
                  onClick={
                    state === "idle"
                      ? handleClockIn
                      : state === "onShift"
                        ? handleClockOut
                        : undefined
                  }
                />
              </div>

              {/* Clock In / Out Time Card Slats */}
              <div className="grid w-full grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-neutral-50 border border-neutral-100 p-4 text-left">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Clock in
                  </p>
                  <p className="mt-1 text-base font-extrabold text-neutral-800 tabular-nums">
                    {formatTime(record?.clockIn) || (
                      <span className="text-neutral-300 font-bold">—</span>
                    )}
                  </p>
                </div>
                <div className="rounded-2xl bg-neutral-50 border border-neutral-100 p-4 text-left">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Clock out
                  </p>
                  <p className="mt-1 text-base font-extrabold text-neutral-800 tabular-nums">
                    {formatTime(record?.clockOut) || (
                      <span className="text-neutral-300 font-bold">—</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Geofence Compliance Advisory Notice */}
              <div className="mt-6 flex items-start gap-2.5 text-left bg-neutral-50/50 border border-neutral-100 p-3.5 rounded-xl">
                <MapPin className="h-4 w-4 text-[#FF5A5F] shrink-0 mt-0.5 animate-pulse" />
                <p className="text-[11px] leading-relaxed text-neutral-500 font-medium">
                  Your device&apos;s location is cross-checked against your
                  workspace coordinates upon trigger submission. Please verify
                  that your system location toggles are enabled.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </motion.div>
  );
}

// =========================================================
// CUSTOM INTERACTIVE VIBRANT SHIFT ACTION CONTROLLER BUTTON
// =========================================================
function ClockButton({
  state,
  busy,
  onClick,
}: {
  state: "idle" | "onShift" | "done";
  busy: boolean;
  onClick?: () => void;
}) {
  if (state === "done") {
    return (
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-full border-2 border-emerald-500/20 bg-emerald-50 text-emerald-600 shadow-lg shadow-emerald-50/40"
      >
        <CheckCircle2 className="h-9 w-9 text-emerald-500" />
        <span className="text-xs font-bold px-4 leading-tight tracking-tight">
          Shift complete
        </span>
      </motion.div>
    );
  }

  const isClockIn = state === "idle";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="group relative flex h-40 w-40 items-center justify-center rounded-full outline-none disabled:opacity-80 disabled:cursor-not-allowed"
      aria-label={isClockIn ? "Clock in" : "Clock out"}
    >
      {/* Premium Breathing Radial Echo Rings */}
      {!busy && (
        <>
          <span
            className={cn(
              "absolute inset-0 rounded-full animate-ping opacity-60",
              isClockIn ? "bg-[#FF5A5F]/20" : "bg-neutral-800/15",
            )}
            style={{ animationDuration: "2.4s" }}
          />
          <span
            className={cn(
              "absolute inset-2 rounded-full animate-ping opacity-40",
              isClockIn ? "bg-[#FF7E67]/20" : "bg-neutral-800/10",
            )}
            style={{ animationDuration: "2.4s", animationDelay: "0.5s" }}
          />
        </>
      )}

      {/* Primary Interaction Sphere */}
      <span
        className={cn(
          "relative flex h-32 w-32 flex-col items-center justify-center gap-1.5 rounded-full text-white shadow-xl transition-all duration-300 ease-out",
          "group-hover:scale-105 group-active:scale-95",
          isClockIn
            ? "bg-gradient-to-br from-[#FF5A5F] via-[#FF6B6B] to-[#FF7E67] shadow-[#FF5A5F]/30"
            : "bg-gradient-to-br from-neutral-800 to-neutral-950 shadow-neutral-900/30",
        )}
      >
        {busy ? (
          <Loader2 className="h-7 w-7 animate-spin text-white" />
        ) : (
          <>
            {isClockIn ? (
              <LogIn className="h-7 w-7" />
            ) : (
              <LogOut className="h-7 w-7" />
            )}
            <span className="text-xs font-extrabold tracking-wide uppercase">
              {isClockIn ? "Clock in" : "Clock out"}
            </span>
          </>
        )}
      </span>
    </button>
  );
}

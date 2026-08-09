"use client";

import { useEffect, useState } from "react";
import { LogIn, LogOut, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiClientError } from "@/lib/api";
import { AttendanceRecord } from "@/types";
import { formatTime, cn } from "@/lib/utils";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useAuth } from "@/lib/auth-context";

export default function StaffDashboardPage() {
  const { user } = useAuth();
  const [record, setRecord] = useState<AttendanceRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [clockingIn, setClockingIn] = useState(false);
  const [clockingOut, setClockingOut] = useState(false);
  const { getLocation } = useGeolocation();

  // "now" is deliberately null until mount, then ticks every second. Rendering
  // a live Date() directly on first render would mismatch between the
  // server-rendered HTML and the client (hydration warning) since the server
  // and the browser render at different instants - so we wait for the client
  // to mount, then start the clock.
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
      toast.error(err instanceof ApiClientError ? err.message : "Failed to load today's status");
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
      const res = await api.post<AttendanceRecord>("/attendance/clock-in", { latitude, longitude });
      setRecord(res);
      toast.success("Clocked in successfully");
    } catch (err) {
      toast.error(err instanceof ApiClientError || err instanceof Error ? err.message : "Failed to clock in");
    } finally {
      setClockingIn(false);
    }
  }

  async function handleClockOut() {
    setClockingOut(true);
    try {
      const { latitude, longitude } = await getLocation();
      const res = await api.post<AttendanceRecord>("/attendance/clock-out", { latitude, longitude });
      setRecord(res);
      toast.success("Clocked out — see you next time!");
    } catch (err) {
      toast.error(err instanceof ApiClientError || err instanceof Error ? err.message : "Failed to clock out");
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

  const state: "idle" | "onShift" | "done" =
    !record?.clockIn ? "idle" : !record?.clockOut ? "onShift" : "done";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {greeting}, {user?.firstName} 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {now?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) ?? "\u00A0"}
        </p>
      </div>

      {loading ? (
        <Skeleton className="h-[30rem] w-full max-w-md rounded-3xl" />
      ) : (
        <Card className="max-w-md border-border/60 shadow-sm">
          <CardContent className="p-8 sm:p-10 flex flex-col items-center text-center">
            {/* Live clock */}
            <p className="text-4xl sm:text-5xl font-bold tracking-tight tabular-nums">
              {now
                ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
                : "\u00A0"}
            </p>

            <div className="mt-3">
              {record?.status ? (
                <StatusBadge status={record.status} />
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
                  Not clocked in
                </span>
              )}
            </div>

            {/* Animated clock in/out control */}
            <div className="relative mt-10 mb-8 flex items-center justify-center">
              <ClockButton
                state={state}
                busy={clockingIn || clockingOut}
                onClick={state === "idle" ? handleClockIn : state === "onShift" ? handleClockOut : undefined}
              />
            </div>

            {/* Clock in / out times */}
            <div className="grid w-full grid-cols-2 gap-3">
              <div className="rounded-2xl bg-muted/50 p-4 text-left">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Clock in</p>
                <p className="mt-1 text-base font-bold tabular-nums">{formatTime(record?.clockIn)}</p>
              </div>
              <div className="rounded-2xl bg-muted/50 p-4 text-left">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Clock out</p>
                <p className="mt-1 text-base font-bold tabular-nums">{formatTime(record?.clockOut)}</p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2 text-left">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Your location is checked against the hospital's registered site when you clock in or out. Make sure location access is enabled.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/**
 * Big circular tap target for clock in/out. "idle" pulses gently to invite the
 * tap; "onShift" switches to a dark, distinct look so it's unmistakably a
 * different action; "done" becomes a static (non-animated) success state.
 */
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
      <div className="flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-full border-2 border-success/30 bg-success/10 text-success">
        <CheckCircle2 className="h-9 w-9" />
        <span className="text-xs font-semibold px-4 leading-tight">Shift complete</span>
      </div>
    );
  }

  const isClockIn = state === "idle";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="group relative flex h-40 w-40 items-center justify-center rounded-full outline-none disabled:cursor-not-allowed"
      aria-label={isClockIn ? "Clock in" : "Clock out"}
    >
      {/* Breathing rings - only while idle/waiting for action, not while busy */}
      {!busy && (
        <>
          <span
            className={cn(
              "absolute inset-0 rounded-full animate-ping",
              isClockIn ? "bg-primary/25" : "bg-slate-800/20",
            )}
            style={{ animationDuration: "2.2s" }}
          />
          <span
            className={cn(
              "absolute inset-2 rounded-full animate-ping",
              isClockIn ? "bg-primary/20" : "bg-slate-800/15",
            )}
            style={{ animationDuration: "2.2s", animationDelay: "0.4s" }}
          />
        </>
      )}

      {/* Main circle */}
      <span
        className={cn(
          "relative flex h-32 w-32 flex-col items-center justify-center gap-1.5 rounded-full text-white shadow-xl transition-transform duration-200 ease-out",
          "group-hover:scale-105 group-active:scale-95",
          isClockIn
            ? "bg-gradient-to-br from-primary to-orange-600 shadow-primary/40"
            : "bg-gradient-to-br from-slate-800 to-slate-900 shadow-slate-900/40",
        )}
      >
        {busy ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : (
          <>
            {isClockIn ? <LogIn className="h-8 w-8" /> : <LogOut className="h-8 w-8" />}
            <span className="text-sm font-bold">{isClockIn ? "Clock in" : "Clock out"}</span>
          </>
        )}
      </span>
    </button>
  );
}

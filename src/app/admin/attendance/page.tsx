"use client";

import { useEffect, useState, useCallback } from "react";
import { Download, CalendarCheck, MapPin, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { api, ApiClientError, API_URL } from "@/lib/api";
import { AttendanceRecord, Paginated, User } from "@/types";
import { formatDate, formatTime } from "@/lib/utils";

type RangeOption = "day" | "week" | "month" | "year" | "custom";

export default function AdminAttendancePage() {
  const [range, setRange] = useState<RangeOption>("week");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [userId, setUserId] = useState<string>("all");
  const [staff, setStaff] = useState<User[]>([]);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // Load team list for select dropdown
  useEffect(() => {
    api
      .get<Paginated<User>>("/staff?pageSize=200")
      .then((res) => setStaff(res.items))
      .catch(() => {});
  }, []);

  // Structural memoized URL query search builder
  const buildQuery = useCallback(() => {
    const q = new URLSearchParams();
    q.set("range", range);
    if (range === "custom") {
      if (from) q.set("from", from);
      if (to) q.set("to", to);
    }
    if (userId !== "all") q.set("userId", userId);
    return q;
  }, [range, from, to, userId]);

  // Main state load protocol
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = buildQuery();
      q.set("pageSize", "100");
      const res = await api.get<Paginated<AttendanceRecord>>(
        `/attendance?${q.toString()}`,
      );
      setRecords(res.items);
      setTotal(res.total);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Failed to load attendance",
      );
    } finally {
      setLoading(false);
    }
  }, [buildQuery]);

  useEffect(() => {
    load();
  }, [load]);

  // Premium secure export extraction protocol
  async function handleExport() {
    setExporting(true);
    try {
      const token =
        localStorage.getItem("dnc_token") ||
        localStorage.getItem("token") ||
        localStorage.getItem("presenza_token");
      const q = buildQuery();
      const res = await fetch(`${API_URL}/attendance/export?${q.toString()}`, {
        method: "GET",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: "include",
      });
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `attendance-${range}-${Date.now()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Attendance sheet successfully downloaded");
    } catch (error) {
      console.error(error);
      toast.error("Failed to export attendance metrics");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Layout Header block container */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
            Attendance Log
          </h1>
          <p className="text-sm font-semibold text-neutral-400">
            {total} verified record{total === 1 ? "" : "s"} logged in this
            interval.
          </p>
        </div>

        {/* Animated Export Trigger */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full sm:w-auto"
        >
          <Button
            onClick={handleExport}
            disabled={exporting}
            variant="outline"
            className="w-full sm:w-auto border-neutral-200 text-neutral-700 hover:bg-neutral-50 font-bold rounded-xl flex items-center justify-center gap-2 h-10 shadow-sm transition-all"
          >
            {exporting ? (
              <svg
                className="animate-spin h-4 w-4 text-neutral-500"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              <Download className="h-4 w-4 text-neutral-500" />
            )}
            <span>Export CSV</span>
          </Button>
        </motion.div>
      </div>

      {/* Grid parameter control decks */}
      <Card className="rounded-2xl border border-neutral-100 shadow-sm shadow-neutral-100/60 bg-white">
        <CardContent className="p-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 items-end">
            <div className="space-y-2">
              <Label className="font-bold text-neutral-700 text-xs">
                Period Range
              </Label>
              <Select
                value={range}
                onValueChange={(v) => setRange(v as RangeOption)}
              >
                <SelectTrigger className="rounded-xl border-neutral-200 focus:ring-[#FF5A5F]/20 focus:border-[#FF5A5F] bg-white h-10 font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-neutral-100 shadow-lg">
                  <SelectItem value="day" className="rounded-lg font-medium">
                    Today
                  </SelectItem>
                  <SelectItem value="week" className="rounded-lg font-medium">
                    This week
                  </SelectItem>
                  <SelectItem value="month" className="rounded-lg font-medium">
                    This month
                  </SelectItem>
                  <SelectItem value="year" className="rounded-lg font-medium">
                    This year
                  </SelectItem>
                  <SelectItem value="custom" className="rounded-lg font-medium">
                    Custom range
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* PART 1 BOUNDARY REACHED: COMPANION RENDER CONTINUES IN PART 2 */}
            {/* Step 1B: Conditional Custom Date Range Input Fields */}
            <AnimatePresence mode="popLayout">
              {range === "custom" && (
                <>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-2"
                  >
                    <Label className="font-bold text-neutral-700 text-xs">
                      From
                    </Label>
                    <Input
                      type="date"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F] h-10 font-medium"
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-2"
                  >
                    <Label className="font-bold text-neutral-700 text-xs">
                      To
                    </Label>
                    <Input
                      type="date"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F] h-10 font-medium"
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Step 1C: Staff Filter Selection Dropdown */}
            <div className="space-y-2">
              <Label className="font-bold text-neutral-700 text-xs">
                Staff Filter
              </Label>
              <Select value={userId} onValueChange={setUserId}>
                <SelectTrigger className="rounded-xl border-neutral-200 focus:ring-[#FF5A5F]/20 focus:border-[#FF5A5F] bg-white h-10 font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-neutral-100 shadow-lg">
                  <SelectItem value="all" className="rounded-lg font-medium">
                    All active staff
                  </SelectItem>
                  {staff.map((s) => (
                    <SelectItem
                      key={s.id}
                      value={s.id}
                      className="rounded-lg font-medium"
                    >
                      {s.firstName} {s.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Attendance Records Display Grid Area */}
      <Card className="rounded-2xl border border-neutral-100 shadow-sm shadow-neutral-100/60 bg-white overflow-hidden">
        <CardContent className="p-0">
          <AnimatePresence mode="wait">
            {loading ? (
              /* A: Premium Skeleton Pulse States Container */
              <motion.div
                key="loading-skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 p-6"
              >
                <div className="flex justify-between items-center pb-2 border-b border-neutral-50">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Skeleton
                      key={idx}
                      className="h-4 w-20 rounded-md bg-neutral-100"
                    />
                  ))}
                </div>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Skeleton
                    key={idx}
                    className="h-11 w-full rounded-xl bg-neutral-50/60"
                  />
                ))}
              </motion.div>
            ) : records.length === 0 ? (
              /* B: Centered Dashboard Empty State Layout */
              <motion.div
                key="empty-dashboard"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-12 text-center"
              >
                <EmptyState
                  icon={CalendarCheck}
                  title="No shifts recorded"
                  description="Try modifying your active filter selection or choose an expanded custom date window."
                />
              </motion.div>
            ) : (
              /* C: High-Utility Interactive Layout Table Viewport */
              <motion.div
                key="attendance-table"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-x-auto"
              >
                <Table>
                  <TableHeader className="bg-neutral-50/70 border-b border-neutral-100">
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Date
                      </TableHead>
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Staff Member
                      </TableHead>
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Clock In
                      </TableHead>
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Clock Out
                      </TableHead>
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Geofence Distance
                      </TableHead>
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Shift Status
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {records.map((r, i) => (
                      <motion.tr
                        key={r.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(i * 0.03, 0.3) }}
                        className="border-b border-neutral-50 last:border-none hover:bg-neutral-50/40 transition-colors"
                      >
                        <TableCell className="font-bold text-neutral-800 text-sm px-6 py-4.5">
                          {formatDate(r.date)}
                        </TableCell>
                        <TableCell className="font-semibold text-neutral-700 text-sm px-6 py-4.5">
                          {r.user?.firstName} {r.user?.lastName}
                        </TableCell>
                        <TableCell className="font-medium text-neutral-600 text-sm px-6 py-4.5">
                          {formatTime(r.clockIn)}
                        </TableCell>
                        <TableCell className="font-medium text-neutral-600 text-sm px-6 py-4.5">
                          {formatTime(r.clockOut) || "—"}
                        </TableCell>
                        <TableCell className="text-neutral-500 font-medium text-sm px-6 py-4.5">
                          {r.clockInDistanceM != null ? (
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-neutral-50 border border-neutral-100 rounded-lg text-xs font-bold text-neutral-600">
                              <MapPin className="h-3 w-3 text-[#FF5A5F]" />
                              {Math.round(r.clockInDistanceM)}m away
                            </span>
                          ) : (
                            <span className="text-neutral-300 font-bold">
                              —
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="px-6 py-4.5">
                          <StatusBadge status={r.status} />
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { CalendarCheck, History } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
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
import { api, ApiClientError } from "@/lib/api";
import { AttendanceRecord, Paginated } from "@/types";
import { formatDate, formatTime } from "@/lib/utils";

type RangeOption = "day" | "week" | "month" | "year";

// Visual staggering metrics hooks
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

export default function StaffAttendancePage() {
  const [range, setRange] = useState<RangeOption>("month");
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // Securely query internal employee log properties
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<Paginated<AttendanceRecord>>(
        `/attendance/me?range=${range}&pageSize=100`,
      );
      setRecords(res.items);
      setTotal(res.total);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Failed to load attendance metrics",
      );
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Page Header and Filtering Cluster Row Layout */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="space-y-0.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <History className="h-5 w-5 text-[#FF5A5F]" />
            My Attendance History
          </h1>
          <p className="text-sm font-semibold text-neutral-400">
            {total} verified record{total === 1 ? "" : "s"} logged in this view.
          </p>
        </div>

        {/* Responsive Selector Input Anchor */}
        <div className="w-full sm:w-48 space-y-1.5">
          <Label className="sr-only">Period Window</Label>
          <Select
            value={range}
            onValueChange={(v) => setRange(v as RangeOption)}
          >
            <SelectTrigger className="rounded-xl border-neutral-200 bg-white h-10 font-bold text-neutral-700 focus:ring-[#FF5A5F]/20 focus:border-[#FF5A5F]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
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
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* PART 1 BOUNDARY REACHED: COMPANION DATA RENDER CONTINUES IN PART 2 */}
      {/* Main Attendance Records Display Grid Area */}
      <motion.div variants={itemVariants}>
        <Card className="rounded-2xl border border-neutral-100 shadow-sm shadow-neutral-100/60 bg-white overflow-hidden">
          <CardContent className="p-0">
            <AnimatePresence mode="wait">
              {loading ? (
                /* A: Clean Skeleton Row Animation States */
                <motion.div
                  key="history-skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 p-6"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-50">
                    {Array.from({ length: 4 }).map((_, idx) => (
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
                /* B: Centered Empty History State Block */
                <motion.div
                  key="history-empty"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-12 text-center"
                >
                  <EmptyState
                    icon={CalendarCheck}
                    title="No attendance logged"
                    description="Your verified clock-in records for this selected period will automatically appear right here."
                  />
                </motion.div>
              ) : (
                /* C: High-Utility Interactive Layout Table Viewport */
                <motion.div
                  key="history-table"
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
                          Clock In
                        </TableHead>
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                          Clock Out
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
                          transition={{ delay: Math.min(i * 0.02, 0.25) }}
                          className="border-b border-neutral-50 last:border-none hover:bg-neutral-50/40 transition-colors"
                        >
                          <TableCell className="font-bold text-neutral-800 text-sm px-6 py-4.5">
                            {formatDate(r.date)}
                          </TableCell>
                          <TableCell className="font-semibold text-neutral-600 text-sm px-6 py-4.5">
                            {formatTime(r.clockIn)}
                          </TableCell>
                          <TableCell className="font-semibold text-neutral-600 text-sm px-6 py-4.5">
                            {formatTime(r.clockOut) || (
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
      </motion.div>
    </motion.div>
  );
}

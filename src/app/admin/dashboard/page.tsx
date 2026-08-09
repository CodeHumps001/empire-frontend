"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  Clock3,
  UserX,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { api } from "@/lib/api";
import { AttendanceRecord, Paginated, User } from "@/types";
import { formatTime } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

// Entry animation presets for structural fluidity
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
} as const;

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
} as const;

export default function AdminDashboardPage() {
  const { user, hospital } = useAuth();
  const [loading, setLoading] = useState(true);
  const [totalStaff, setTotalStaff] = useState(0);
  const [today, setToday] = useState<AttendanceRecord[]>([]);

  // Fetch critical operational tracking numbers concurrently
  useEffect(() => {
    (async () => {
      try {
        const [staffRes, attendanceRes] = await Promise.all([
          api.get<Paginated<User>>("/staff?pageSize=1"),
          api.get<Paginated<AttendanceRecord>>(
            "/attendance?range=day&pageSize=50",
          ),
        ]);
        setTotalStaff(staffRes.total);
        setToday(attendanceRes.items);
      } catch {
        // Fallbacks are safely handled in visual states below
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const presentCount = today.filter((r) => r.status === "PRESENT").length;
  const lateCount = today.filter((r) => r.status === "LATE").length;
  const notClockedIn = Math.max(totalStaff - today.length, 0);

  // Surface prominent configuration reminders for baseline coordinates
  const locationNotConfigured =
    hospital && hospital.latitude === 0 && hospital.longitude === 0;

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Banner Cluster */}
      <motion.div variants={itemVariants} className="space-y-0.5">
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
          Welcome back, {user?.firstName} 👋
        </h1>
        <p className="text-sm font-semibold text-neutral-400">
          Here is an immediate overview of your workspace actions today.
        </p>
      </motion.div>

      {/* Critical Core Setup Action Notice Banner */}
      {locationNotConfigured && (
        <motion.div variants={itemVariants}>
          <Link
            href="/admin/settings"
            className="flex items-center gap-4 rounded-2xl border border-[#FF5A5F]/20 bg-[#FF5A5F]/5 p-4 sm:px-5 transition-all duration-200 hover:bg-[#FF5A5F]/10 group"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF5A5F]/15 text-[#FF5A5F] group-hover:scale-105 transition-transform">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#FF5A5F] tracking-tight">
                Configure your facility&apos;s clock-in location coordinates
              </p>
              <p className="text-xs font-medium text-neutral-500 mt-0.5 leading-relaxed">
                Staff members cannot log attendance records until this boundary
                is defined. Tap here to finish your workspace setup instantly.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#FF5A5F] shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      )}

      {/* Overview Analytics Status Metric Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl bg-neutral-100" />
          ))
        ) : (
          <>
            {/* Tuned colors to match our exact coral guidance theme profile layout */}
            <StatCard
              label="Total personnel"
              value={totalStaff}
              icon={Users}
              accent="primary"
            />
            <StatCard
              label="Clocked in today"
              value={presentCount}
              icon={UserCheck}
              accent="success"
            />
            <StatCard
              label="Late arrivals"
              value={lateCount}
              icon={Clock3}
              accent="muted"
            />
            <StatCard
              label="Remaining staff"
              value={notClockedIn}
              icon={UserX}
              accent="muted"
            />
          </>
        )}
      </motion.div>

      {/* PART 1 BOUNDARY REACHED: COMPANION RENDER CONTINUES IN PART 2 */}
      {/* Real-time Activity Hub Grid */}
      <motion.div variants={itemVariants}>
        <Card className="rounded-2xl border border-neutral-100 shadow-sm shadow-neutral-100/60 bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 px-6 py-4.5 border-b border-neutral-50 bg-white">
            <CardTitle className="text-base font-extrabold text-neutral-800 tracking-tight">
              Today&apos;s Attendance Logs
            </CardTitle>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs font-bold text-[#FF5A5F] hover:text-[#FF444A] hover:bg-[#FF5A5F]/5 rounded-xl px-3 h-8 flex items-center gap-1.5 transition-colors"
                asChild
              >
                <Link href="/admin/attendance">
                  View full logs <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </motion.div>
          </CardHeader>

          <CardContent className="p-0">
            {loading ? (
              /* Skeleton Loader rows block */
              <div className="space-y-4 p-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton
                    key={i}
                    className="h-10 w-full rounded-xl bg-neutral-50"
                  />
                ))}
              </div>
            ) : today.length === 0 ? (
              /* Dashboard Empty State placeholder */
              <div className="p-12 text-center">
                <EmptyState
                  icon={Clock3}
                  title="No shift history logged today"
                  description="When team members begin checking into your geofenced grid parameters, their live statuses will sync right here."
                />
              </div>
            ) : (
              /* High-Utility Real-time Activity Table viewport */
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-neutral-50/50">
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Staff Member
                      </TableHead>
                      <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                        Department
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
                    {today.slice(0, 8).map((r, idx) => (
                      <motion.tr
                        key={r.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.02 }}
                        className="border-b border-neutral-50 last:border-none hover:bg-neutral-50/40 transition-colors"
                      >
                        <TableCell className="font-bold text-neutral-800 text-sm px-6 py-4">
                          {r.user?.firstName} {r.user?.lastName}
                        </TableCell>
                        <TableCell className="font-semibold text-neutral-500 text-sm px-6 py-4">
                          {r.user?.department ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-neutral-100 text-neutral-600 text-xs font-bold border border-neutral-200/40">
                              {r.user.department}
                            </span>
                          ) : (
                            <span className="text-neutral-300 font-bold">
                              —
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="font-medium text-neutral-600 text-sm px-6 py-4">
                          {formatTime(r.clockIn)}
                        </TableCell>
                        <TableCell className="font-medium text-neutral-600 text-sm px-6 py-4">
                          {formatTime(r.clockOut) || (
                            <span className="text-neutral-300 font-bold">
                              —
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <StatusBadge status={r.status} />
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

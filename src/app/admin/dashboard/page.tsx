"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, UserCheck, Clock3, UserX, ArrowRight, MapPin } from "lucide-react";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { api } from "@/lib/api";
import { AttendanceRecord, Paginated, User } from "@/types";
import { formatTime } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

export default function AdminDashboardPage() {
  const { user, hospital } = useAuth();
  const [loading, setLoading] = useState(true);
  const [totalStaff, setTotalStaff] = useState(0);
  const [today, setToday] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [staffRes, attendanceRes] = await Promise.all([
          api.get<Paginated<User>>("/staff?pageSize=1"),
          api.get<Paginated<AttendanceRecord>>("/attendance?range=day&pageSize=50"),
        ]);
        setTotalStaff(staffRes.total);
        setToday(attendanceRes.items);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const presentCount = today.filter((r) => r.status === "PRESENT").length;
  const lateCount = today.filter((r) => r.status === "LATE").length;
  const notClockedIn = Math.max(totalStaff - today.length, 0);

  // New hospitals are created with (0, 0) as a placeholder until the admin
  // sets a real location - staff literally cannot clock in until this is
  // done, so we surface it prominently rather than let it be discovered
  // later as a confusing "too far away" error.
  const locationNotConfigured = hospital && hospital.latitude === 0 && hospital.longitude === 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, {user?.firstName} 👋</h1>
        <p className="text-sm text-muted-foreground mt-1">Here's what's happening at your hospital today.</p>
      </div>

      {locationNotConfigured && (
        <Link
          href="/admin/settings"
          className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4 transition-colors hover:bg-primary/10"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-primary">Set your hospital's clock-in location</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Staff can't clock in until this is set. It only takes a moment — tap here to finish setup.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-primary shrink-0" />
        </Link>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-2xl" />)
        ) : (
          <>
            <StatCard label="Total staff" value={totalStaff} icon={Users} accent="primary" />
            <StatCard label="Clocked in today" value={presentCount} icon={UserCheck} accent="success" />
            <StatCard label="Late arrivals" value={lateCount} icon={Clock3} accent="muted" />
            <StatCard label="Not clocked in yet" value={notClockedIn} icon={UserX} accent="muted" />
          </>
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Today's attendance</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/attendance">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : today.length === 0 ? (
            <EmptyState icon={Clock3} title="No attendance yet today" description="Once staff start clocking in, their status will show up here." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Clock in</TableHead>
                  <TableHead>Clock out</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {today.slice(0, 8).map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.user?.firstName} {r.user?.lastName}</TableCell>
                    <TableCell className="text-muted-foreground">{r.user?.department ?? "—"}</TableCell>
                    <TableCell>{formatTime(r.clockIn)}</TableCell>
                    <TableCell>{formatTime(r.clockOut)}</TableCell>
                    <TableCell><StatusBadge status={r.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

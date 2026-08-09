"use client";

import { useEffect, useState, useCallback } from "react";
import { Download, CalendarCheck, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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

  useEffect(() => {
    api.get<Paginated<User>>("/staff?pageSize=200").then((res) => setStaff(res.items)).catch(() => {});
  }, []);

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

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = buildQuery();
      q.set("pageSize", "100");
      const res = await api.get<Paginated<AttendanceRecord>>(`/attendance?${q.toString()}`);
      setRecords(res.items);
      setTotal(res.total);
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to load attendance");
    } finally {
      setLoading(false);
    }
  }, [buildQuery]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleExport() {
    setExporting(true);
    try {
      const token = localStorage.getItem("dnc_token");
      const q = buildQuery();
      const res = await fetch(`${API_URL}/attendance/export?${q.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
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
      toast.success("Export downloaded");
    } catch {
      toast.error("Failed to export attendance");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Attendance</h1>
          <p className="text-sm text-muted-foreground mt-1">{total} record{total === 1 ? "" : "s"} in this period.</p>
        </div>
        <Button onClick={handleExport} loading={exporting} variant="outline">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label>Period</Label>
              <Select value={range} onValueChange={(v) => setRange(v as RangeOption)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Today</SelectItem>
                  <SelectItem value="week">This week</SelectItem>
                  <SelectItem value="month">This month</SelectItem>
                  <SelectItem value="year">This year</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {range === "custom" && (
              <>
                <div className="space-y-1.5">
                  <Label>From</Label>
                  <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>To</Label>
                  <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <Label>Staff member</Label>
              <Select value={userId} onValueChange={setUserId}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All staff</SelectItem>
                  {staff.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.firstName} {s.lastName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : records.length === 0 ? (
            <div className="p-6">
              <EmptyState icon={CalendarCheck} title="No attendance records" description="Try a different date range or staff filter." />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Staff</TableHead>
                  <TableHead>Clock in</TableHead>
                  <TableHead>Clock out</TableHead>
                  <TableHead>Distance</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{formatDate(r.date)}</TableCell>
                    <TableCell>{r.user?.firstName} {r.user?.lastName}</TableCell>
                    <TableCell>{formatTime(r.clockIn)}</TableCell>
                    <TableCell>{formatTime(r.clockOut)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {r.clockInDistanceM != null ? (
                        <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {Math.round(r.clockInDistanceM)}m</span>
                      ) : "—"}
                    </TableCell>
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

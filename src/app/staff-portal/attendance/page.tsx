"use client";

import { useEffect, useState, useCallback } from "react";
import { CalendarCheck } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { api, ApiClientError } from "@/lib/api";
import { AttendanceRecord, Paginated } from "@/types";
import { formatDate, formatTime } from "@/lib/utils";

type RangeOption = "day" | "week" | "month" | "year";

export default function StaffAttendancePage() {
  const [range, setRange] = useState<RangeOption>("month");
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<Paginated<AttendanceRecord>>(`/attendance/me?range=${range}&pageSize=100`);
      setRecords(res.items);
      setTotal(res.total);
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to load attendance");
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My attendance</h1>
          <p className="text-sm text-muted-foreground mt-1">{total} record{total === 1 ? "" : "s"} in this period.</p>
        </div>
        <div className="w-full sm:w-48 space-y-1.5">
          <Label className="sr-only">Period</Label>
          <Select value={range} onValueChange={(v) => setRange(v as RangeOption)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This week</SelectItem>
              <SelectItem value="month">This month</SelectItem>
              <SelectItem value="year">This year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : records.length === 0 ? (
            <div className="p-6">
              <EmptyState icon={CalendarCheck} title="No attendance yet" description="Your clock-in history for this period will show up here." />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Clock in</TableHead>
                  <TableHead>Clock out</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{formatDate(r.date)}</TableCell>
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

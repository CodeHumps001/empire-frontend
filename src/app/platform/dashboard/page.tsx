"use client";

import { useEffect, useState, useCallback } from "react";
import { Building2, Check, Ban, RotateCcw, Search, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { api, ApiClientError } from "@/lib/api";
import { Paginated, PlatformHospital } from "@/types";
import { formatDate } from "@/lib/utils";

type StatusFilter = "PENDING" | "ACTIVE" | "SUSPENDED" | "all";

const statusBadge: Record<PlatformHospital["status"], { label: string; variant: "warning" | "success" | "destructive" }> = {
  PENDING: { label: "Pending approval", variant: "warning" },
  ACTIVE: { label: "Active", variant: "success" },
  SUSPENDED: { label: "Suspended", variant: "destructive" },
};

export default function PlatformDashboardPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("PENDING");
  const [search, setSearch] = useState("");
  const [hospitals, setHospitals] = useState<PlatformHospital[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [confirmAction, setConfirmAction] = useState<{ hospital: PlatformHospital; nextStatus: PlatformHospital["status"] } | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (status: StatusFilter, searchTerm: string) => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (status !== "all") q.set("status", status);
      if (searchTerm) q.set("search", searchTerm);
      q.set("pageSize", "50");
      const res = await api.get<Paginated<PlatformHospital>>(`/platform/hospitals?${q.toString()}`);
      setHospitals(res.items);
      setTotal(res.total);
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to load hospitals");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(statusFilter, search);
  }, [statusFilter, load]);

  useEffect(() => {
    const t = setTimeout(() => load(statusFilter, search), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function handleConfirm() {
    if (!confirmAction) return;
    setSaving(true);
    try {
      await api.patch(`/platform/hospitals/${confirmAction.hospital.id}/status`, { status: confirmAction.nextStatus });
      toast.success(
        confirmAction.nextStatus === "ACTIVE"
          ? "Hospital approved"
          : confirmAction.nextStatus === "SUSPENDED"
            ? "Hospital suspended"
            : "Hospital reset to pending",
      );
      setConfirmAction(null);
      load(statusFilter, search);
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to update hospital");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Hospitals</h1>
        <p className="text-sm text-muted-foreground mt-1">{total} hospital{total === 1 ? "" : "s"} in this view.</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
          <TabsList>
            <TabsTrigger value="PENDING">Pending</TabsTrigger>
            <TabsTrigger value="ACTIVE">Active</TabsTrigger>
            <TabsTrigger value="SUSPENDED">Suspended</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search hospitals…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
            </div>
          ) : hospitals.length === 0 ? (
            <div className="p-6">
              <EmptyState icon={Building2} title="No hospitals here" description="Nothing matches this filter right now." />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hospital</TableHead>
                  <TableHead>Admin contact</TableHead>
                  <TableHead>Staff</TableHead>
                  <TableHead>Registered</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hospitals.map((h) => (
                  <TableRow key={h.id}>
                    <TableCell>
                      <p className="font-medium">{h.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" /> {h.address || h.slug}
                      </p>
                    </TableCell>
                    <TableCell>
                      {h.admin ? (
                        <>
                          <p className="text-sm">{h.admin.firstName} {h.admin.lastName}</p>
                          <p className="text-xs text-muted-foreground">{h.admin.email}</p>
                        </>
                      ) : (
                        <span className="text-xs text-muted-foreground">No admin found</span>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{h.staffCount}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(h.createdAt)}</TableCell>
                    <TableCell>
                      <Badge variant={statusBadge[h.status].variant}>{statusBadge[h.status].label}</Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2 whitespace-nowrap">
                      {h.status !== "ACTIVE" && (
                        <Button size="sm" onClick={() => setConfirmAction({ hospital: h, nextStatus: "ACTIVE" })}>
                          <Check className="h-3.5 w-3.5" /> Approve
                        </Button>
                      )}
                      {h.status !== "SUSPENDED" && (
                        <Button size="sm" variant="outline" onClick={() => setConfirmAction({ hospital: h, nextStatus: "SUSPENDED" })}>
                          <Ban className="h-3.5 w-3.5" /> Suspend
                        </Button>
                      )}
                      {h.status === "SUSPENDED" && (
                        <Button size="sm" variant="ghost" onClick={() => setConfirmAction({ hospital: h, nextStatus: "PENDING" })}>
                          <RotateCcw className="h-3.5 w-3.5" /> Reset
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!confirmAction} onOpenChange={(o) => !o && setConfirmAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {confirmAction?.nextStatus === "ACTIVE" && "Approve this hospital?"}
              {confirmAction?.nextStatus === "SUSPENDED" && "Suspend this hospital?"}
              {confirmAction?.nextStatus === "PENDING" && "Reset to pending?"}
            </DialogTitle>
            <DialogDescription>
              {confirmAction?.nextStatus === "ACTIVE" &&
                `${confirmAction?.hospital.name} will be able to log in and start using the platform immediately.`}
              {confirmAction?.nextStatus === "SUSPENDED" &&
                `${confirmAction?.hospital.name} will be immediately locked out until reactivated.`}
              {confirmAction?.nextStatus === "PENDING" &&
                `${confirmAction?.hospital.name} will be locked out until approved again.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmAction(null)}>Cancel</Button>
            <Button
              variant={confirmAction?.nextStatus === "SUSPENDED" ? "destructive" : "default"}
              loading={saving}
              onClick={handleConfirm}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

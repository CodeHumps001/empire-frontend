"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Building2,
  Check,
  Ban,
  RotateCcw,
  Search,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { api, ApiClientError } from "@/lib/api";
import { Paginated, PlatformHospital } from "@/types";
import { formatDate } from "@/lib/utils";
import { initials, cn } from "@/lib/utils";

type StatusFilter = "PENDING" | "ACTIVE" | "SUSPENDED" | "all";

// Configuration map for status labels and modern badge variations
const statusBadge: Record<
  PlatformHospital["status"],
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending Review",
    className:
      "bg-amber-50 text-amber-600 border-amber-200/60 font-bold rounded-lg text-[11px] px-2 py-0.5",
  },
  ACTIVE: {
    label: "Active Workspace",
    className:
      "bg-emerald-50 text-emerald-600 border-emerald-200/60 font-bold rounded-lg text-[11px] px-2 py-0.5",
  },
  SUSPENDED: {
    label: "Suspended",
    className:
      "bg-rose-50 text-rose-500 border-rose-200/60 font-bold rounded-lg text-[11px] px-2 py-0.5",
  },
};

// Structural entry animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
} as const;

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
} as const;

export default function PlatformDashboardPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("PENDING");
  const [search, setSearch] = useState("");
  const [hospitals, setHospitals] = useState<PlatformHospital[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [confirmAction, setConfirmAction] = useState<{
    hospital: PlatformHospital;
    nextStatus: PlatformHospital["status"];
  } | null>(null);
  const [saving, setSaving] = useState(false);

  // Core platform query data fetch engine
  const load = useCallback(async (status: StatusFilter, searchTerm: string) => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (status !== "all") q.set("status", status);
      if (searchTerm) q.set("search", searchTerm);
      q.set("pageSize", "50");
      const res = await api.get<Paginated<PlatformHospital>>(
        `/platform/hospitals?${q.toString()}`,
      );
      setHospitals(res.items);
      setTotal(res.total);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Failed to load facility registry data",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Sync tab clicks into primary state
  useEffect(() => {
    load(statusFilter, search);
  }, [statusFilter, load]);

  // Protected 350ms debounce handler for textual filter queries
  useEffect(() => {
    const t = setTimeout(() => load(statusFilter, search), 350);
    return () => clearTimeout(t);
  }, [search, statusFilter, load]);

  // Admin mutation authorization call
  async function handleConfirm() {
    if (!confirmAction) return;
    setSaving(true);
    try {
      await api.patch(
        `/platform/hospitals/${confirmAction.hospital.id}/status`,
        { status: confirmAction.nextStatus },
      );
      toast.success(
        confirmAction.nextStatus === "ACTIVE"
          ? "Facility successfully approved for deployment"
          : confirmAction.nextStatus === "SUSPENDED"
            ? "Facility workspace suspended"
            : "Facility returned to pending review queue",
      );
      setConfirmAction(null);
      load(statusFilter, search);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError
          ? err.message
          : "Failed to execute workspace state switch",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Platform Title Layout Header */}
      <motion.div variants={itemVariants} className="space-y-0.5">
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#FF5A5F]" />
          Platform Control Core
        </h1>
        <p className="text-sm font-semibold text-neutral-400">
          Manage system configurations, workspace deployment logs, and site
          verifications globally.
        </p>
      </motion.div>

      {/* CONTINUED IN PART 2... */}
      {/* Continued structural entry block from Part 1 */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        {/* Premium Workspace Selection Tab Bar Filter */}
        <Tabs
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as StatusFilter)}
          className="w-full sm:w-auto"
        >
          <TabsList className="bg-neutral-100 p-1 rounded-xl h-10 border border-neutral-200/20">
            <TabsTrigger
              value="PENDING"
              className="rounded-lg font-bold text-xs data-[state=active]:bg-white data-[state=active]:text-[#FF5A5F] data-[state=active]:shadow-sm"
            >
              Pending
            </TabsTrigger>
            <TabsTrigger
              value="ACTIVE"
              className="rounded-lg font-bold text-xs data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm"
            >
              Active
            </TabsTrigger>
            <TabsTrigger
              value="SUSPENDED"
              className="rounded-lg font-bold text-xs data-[state=active]:bg-white data-[state=active]:text-rose-500 data-[state=active]:shadow-sm"
            >
              Suspended
            </TabsTrigger>
            <TabsTrigger
              value="all"
              className="rounded-lg font-bold text-xs data-[state=active]:bg-white data-[state=active]:text-neutral-800 data-[state=active]:shadow-sm"
            >
              All logs
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Real-time Dynamic Filter Input */}
        <div className="relative w-full sm:max-w-xs group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 group-focus-within:text-[#FF5A5F] transition-colors" />
          <Input
            placeholder="Search registered workspaces…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 rounded-xl border-neutral-200 focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F] bg-white h-10 font-medium"
          />
        </div>
      </motion.div>

      {/* Core Workspace Registries Database Grid Layout */}
      <motion.div variants={itemVariants}>
        <Card className="rounded-2xl border border-neutral-100 shadow-sm shadow-neutral-100/60 bg-white overflow-hidden">
          <CardContent className="p-0">
            <AnimatePresence mode="wait">
              {loading ? (
                /* Skeleton Load Pulse Grid Rows */
                <motion.div
                  key="platform-skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 p-6"
                >
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton
                      key={i}
                      className="h-14 w-full rounded-xl bg-neutral-50/70"
                    />
                  ))}
                </motion.div>
              ) : hospitals.length === 0 ? (
                /* Minimal Registry Empty State Slat */
                <motion.div
                  key="platform-empty"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-12 text-center"
                >
                  <EmptyState
                    icon={Building2}
                    title="No verified organizations found"
                    description="There are currently no workspace endpoints matching this system filter index."
                  />
                </motion.div>
              ) : (
                /* High-Utility Registry Spreadsheet Panel */
                <motion.div
                  key="platform-table"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="overflow-x-auto"
                >
                  <Table>
                    <TableHeader className="bg-neutral-50/50 border-b border-neutral-100">
                      <TableRow className="hover:bg-transparent border-none">
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                          Facility Workspace
                        </TableHead>
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                          Admin Contact
                        </TableHead>
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                          Staff Count
                        </TableHead>
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                          Registered Date
                        </TableHead>
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11">
                          Status
                        </TableHead>
                        <TableHead className="font-bold text-neutral-600 text-xs px-6 h-11 text-right">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>

                    {/* TABLE BODY AND DIALOG ACTION MODALS RENDERED IN PART 2B */}
                    <TableBody>
                      {hospitals.map((h, i) => (
                        <motion.tr
                          key={h.id}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.02 }}
                          className="border-b border-neutral-50 last:border-none hover:bg-neutral-50/40 transition-colors"
                        >
                          <TableCell className="px-6 py-4.5">
                            <p className="font-bold text-neutral-800 text-sm">
                              {h.name}
                            </p>
                            <p className="text-xs font-semibold text-neutral-400 flex items-center gap-1 mt-1">
                              <MapPin className="h-3 w-3 text-[#FF5A5F]" />{" "}
                              {h.address || h.slug}
                            </p>
                          </TableCell>
                          <TableCell className="px-6 py-4.5">
                            {h.admin ? (
                              <div className="space-y-0.5">
                                <p className="text-sm font-bold text-neutral-700">
                                  {h.admin.firstName} {h.admin.lastName}
                                </p>
                                <p className="text-xs font-medium text-neutral-400">
                                  {h.admin.email}
                                </p>
                              </div>
                            ) : (
                              <span className="text-xs font-bold text-neutral-300">
                                No profile link
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="font-bold text-neutral-500 text-sm px-6 py-4.5">
                            {h.staffCount} staff
                          </TableCell>
                          <TableCell className="font-medium text-neutral-400 text-xs px-6 py-4.5">
                            {formatDate(h.createdAt)}
                          </TableCell>
                          <TableCell className="px-6 py-4.5">
                            <span className={statusBadge[h.status].className}>
                              {statusBadge[h.status].label}
                            </span>
                          </TableCell>
                          <TableCell className="text-right px-6 py-4.5 space-x-2 whitespace-nowrap">
                            {h.status !== "ACTIVE" && (
                              <Button
                                size="sm"
                                onClick={() =>
                                  setConfirmAction({
                                    hospital: h,
                                    nextStatus: "ACTIVE",
                                  })
                                }
                                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold px-3 h-8 shadow-sm transition-colors"
                              >
                                <Check className="h-3.5 w-3.5 mr-1" /> Approve
                              </Button>
                            )}
                            {h.status !== "SUSPENDED" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  setConfirmAction({
                                    hospital: h,
                                    nextStatus: "SUSPENDED",
                                  })
                                }
                                className="border-neutral-200 hover:bg-rose-50 text-neutral-600 hover:text-rose-600 hover:border-rose-100 rounded-xl text-xs font-bold px-3 h-8 shadow-sm transition-all"
                              >
                                <Ban className="h-3.5 w-3.5 mr-1" /> Suspend
                              </Button>
                            )}
                            {h.status === "SUSPENDED" && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  setConfirmAction({
                                    hospital: h,
                                    nextStatus: "PENDING",
                                  })
                                }
                                className="text-neutral-500 hover:bg-neutral-100 rounded-xl text-xs font-bold px-3 h-8 transition-colors"
                              >
                                <RotateCcw className="h-3.5 w-3.5 mr-1" /> Reset
                                Review
                              </Button>
                            )}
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

      {/* Confirmation dialog overlay */}
      <Dialog
        open={!!confirmAction}
        onOpenChange={(o) => !o && setConfirmAction(null)}
      >
        <DialogContent className="rounded-2xl border-neutral-100 shadow-2xl p-6 bg-white max-w-sm">
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-base font-extrabold text-neutral-800 tracking-tight">
              {confirmAction?.nextStatus === "ACTIVE" &&
                "Authorize this workspace deployment?"}
              {confirmAction?.nextStatus === "SUSPENDED" &&
                "Suspend this workspace deployment?"}
              {confirmAction?.nextStatus === "PENDING" &&
                "Revert workspace to pending review?"}
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-neutral-400 leading-relaxed">
              {confirmAction?.nextStatus === "ACTIVE" &&
                `${confirmAction?.hospital.name} will immediately gain full operational capability, allowing staff onboarding profiles to connect.`}
              {confirmAction?.nextStatus === "SUSPENDED" &&
                `${confirmAction?.hospital.name} configuration access tokens will be terminated, locking out all associated profiles instantly.`}
              {confirmAction?.nextStatus === "PENDING" &&
                `${confirmAction?.hospital.name} credentials will be safely paused pending subsequent manual platform verification approvals.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex items-center gap-2.5 pt-4">
            <Button
              variant="outline"
              onClick={() => setConfirmAction(null)}
              className="rounded-xl border-neutral-200 font-bold text-xs h-9"
            >
              Cancel
            </Button>
            <Button
              variant={
                confirmAction?.nextStatus === "SUSPENDED"
                  ? "destructive"
                  : "default"
              }
              loading={saving}
              onClick={handleConfirm}
              className={cn(
                "rounded-xl font-bold text-xs h-9 px-4 text-white shadow-sm",
                confirmAction?.nextStatus === "ACTIVE" &&
                  "bg-emerald-600 hover:bg-emerald-700",
                confirmAction?.nextStatus === "PENDING" &&
                  "bg-neutral-900 hover:bg-neutral-800",
                confirmAction?.nextStatus === "SUSPENDED" &&
                  "bg-rose-500 hover:bg-rose-600",
              )}
            >
              Confirm Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}

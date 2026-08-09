import { Badge } from "@/components/ui/badge";
import { AttendanceStatus } from "@/types";

const map: Record<AttendanceStatus, { label: string; variant: "success" | "warning" | "destructive" | "secondary" }> = {
  PRESENT: { label: "Present", variant: "success" },
  LATE: { label: "Late", variant: "warning" },
  ON_LEAVE: { label: "On Leave", variant: "secondary" },
  ABSENT: { label: "Absent", variant: "destructive" },
};

export function StatusBadge({ status }: { status: AttendanceStatus }) {
  const cfg = map[status];
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}

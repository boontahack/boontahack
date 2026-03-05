import { Badge } from "@/components/ui/Badge";

const statusConfig: Record<string, { label: string; variant: "default" | "success" | "warning" | "danger" | "info" }> = {
  pending: { label: "Pending", variant: "warning" },
  approved: { label: "Approved", variant: "info" },
  active: { label: "Active", variant: "success" },
  completed: { label: "Completed", variant: "default" },
  denied: { label: "Denied", variant: "danger" },
  cancelled: { label: "Cancelled", variant: "default" },
};

export function RentalStatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { label: status, variant: "default" as const };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}

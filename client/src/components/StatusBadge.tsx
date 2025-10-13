import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Status = "Pending" | "Approved" | "Rejected" | "Completed";

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants = {
    Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    Approved: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
    Rejected: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
    Completed: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  };

  const icons = {
    Pending: "○",
    Approved: "✓",
    Rejected: "✕",
    Completed: "●",
  };

  return (
    <Badge
      variant="outline"
      className={cn("rounded-full px-3 py-1 text-xs font-semibold border", variants[status])}
      data-testid={`badge-status-${status.toLowerCase()}`}
    >
      <span className="mr-1.5">{icons[status]}</span>
      {status}
    </Badge>
  );
}

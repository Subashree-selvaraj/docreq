import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex gap-2 p-4">
      <StatusBadge status="Pending" />
      <StatusBadge status="Approved" />
      <StatusBadge status="Rejected" />
      <StatusBadge status="Completed" />
    </div>
  );
}

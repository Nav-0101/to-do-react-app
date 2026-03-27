import { Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { StatusBadgeProps, TaskStatus } from "../../types/task";

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const icons: Record<TaskStatus, React.ReactNode> = {
    "in-progress": <Clock size={12} style={{ marginRight: 4 }} />,
    pending: <AlertCircle size={12} style={{ marginRight: 4 }} />,
    completed: <CheckCircle2 size={12} style={{ marginRight: 4 }} />,
  };

  const labels: Record<TaskStatus, string> = {
    "in-progress": "In Progress",
    pending: "Pending",
    completed: "Completed",
  };

  return (
    <span className={`status-badge ${status}`}>
      {icons[status]}
      {labels[status]}
    </span>
  );
};

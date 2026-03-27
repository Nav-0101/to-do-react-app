import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { TaskGroupProps, TaskStatus } from "../../types/task";
import { TaskItem } from "./TaskItem";

export const TaskGroup = ({
  title,
  status,
  tasks,
  onEdit,
  onDelete,
  onToggle,
  defaultOpen = true,
  icon: Icon,
}: TaskGroupProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const filteredTasks = tasks.filter((t) => t.status === status);
  const count = filteredTasks.length;

  const statusColors: Record<
    TaskStatus,
    {
      bg: string;
      border: string;
      text: string;
      icon: string;
    }
  > = {
    pending: {
      bg: "#f3f4f6",
      border: "#e5e7eb",
      text: "#4b5563",
      icon: "#6b7280",
    },
    "in-progress": {
      bg: "#ffedd5",
      border: "#fed7aa",
      text: "#ea580c",
      icon: "#ea580c",
    },
    completed: {
      bg: "#dcfce7",
      border: "#bbf7d0",
      text: "#16a34a",
      icon: "#16a34a",
    },
  };

  const colors = statusColors[status] || statusColors["pending"];

  return (
    <div className="task-group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="task-group-header"
        style={{ borderLeft: `4px solid ${colors.icon}` }}
      >
        <div className="task-group-title">
          {Icon && <Icon size={16} color={colors.icon} />}
          <span className="task-group-title-text">{title}</span>
          <span className="task-group-count">{count}</span>
        </div>
        {isOpen ? (
          <ChevronUp size={16} color="#034EA2" />
        ) : (
          <ChevronDown size={16} color="#034EA2" />
        )}
      </button>

      {isOpen && (
        <div className="task-group-content">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            ))
          ) : (
            <div className="empty-state" style={{ padding: "24px" }}>
              <p style={{ fontSize: "14px", color: "#231F20" }}>
                No tasks in this section
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

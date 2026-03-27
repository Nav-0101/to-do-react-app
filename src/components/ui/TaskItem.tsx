import { MouseEvent, useEffect, useRef, useState } from "react";
import { CheckCircle2, Circle, Edit2, Trash2 } from "lucide-react";
import { TaskItemProps } from "../../types/task";
import { StatusBadge } from "./StatusBadge";

export const TaskItem = ({
  task,
  onEdit,
  onDelete,
  onToggle,
}: TaskItemProps) => {
  const [_, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  const handleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    const checkOverflow = () => {
      if (descriptionRef.current) {
        const el = descriptionRef.current;
        const lineHeight = parseInt(window.getComputedStyle(el).lineHeight);
        const maxHeight = lineHeight * 4;
        setShowReadMore(el.scrollHeight > maxHeight);
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [task.description, isExpanded]);

  return (
    <div
      className={`task-item ${task.status === "completed" ? "completed" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="task-item-content">
        <div className="task-item-left">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id)}
            className={`task-item-checkbox ${
              task.status === "completed" ? "completed" : "pending"
            }`}
            title={
              task.status === "completed"
                ? "Mark as Incomplete"
                : "Mark as Complete"
            }
          >
            {task.status === "completed" ? (
              <CheckCircle2 size={20} />
            ) : (
              <Circle size={20} />
            )}
          </button>

          {/* Task Info */}
          <div className="task-item-info">
            {/* Task Title + Task Status Badge */}
            <div className="task-item-title-row">
              <h3
                className={`task-item-title ${
                  task.status === "completed" ? "completed" : ""
                }`}
              >
                {task.title}
              </h3>
              <StatusBadge status={task.status} />
            </div>

            {/* Task Description */}
            <p
              ref={descriptionRef}
              className={`task-item-description${
                task.status === "completed" ? " completed" : ""
              }${isExpanded ? " expanded" : " collapsed"}`}
            >
              {task.description}
            </p>
            {showReadMore && (
              <button onClick={handleReadMore} className="read-more-btn">
                {isExpanded ? "Read Less" : "Read More"}
              </button>
            )}

            {/* Date + Edit/Delete Buttons */}
            <div className="task-item-meta">
              <p className="task-item-date">{task.date}</p>
              <div className="task-item-actions-inline">
                <button
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    onEdit(task);
                  }}
                  className="btn-icon"
                  title="Edit Task"
                >
                  <Edit2 size={14} color={"#034EA2"} />
                </button>
                <button
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    onDelete(task.id);
                  }}
                  className="btn-icon btn-icon-delete"
                  title="Delete Task"
                >
                  <Trash2 size={14} color={"#E32A34"} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {task.status === "in-progress" && (
        <div className="task-item-status-dot"></div>
      )}
    </div>
  );
};

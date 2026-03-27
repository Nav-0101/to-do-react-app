import { useTaskStore } from "../../store/useTaskStore";
import { TaskStore } from "../../types/task";

export const ProductivityStats = () => {
  const tasks = useTaskStore((state: TaskStore) => state.tasks);

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const inProgressCount = tasks.filter(
    (t) => t.status === "in-progress"
  ).length;
  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const progressPercent =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="stats-card">
      <h3 className="stats-card-title">Productivity Stats</h3>
      <div className="stats-grid">
        <div className="stats-item">
          <div className="stats-item-value">{completedCount}</div>
          <div className="stats-item-label">Completed</div>
        </div>
        <div className="stats-item">
          <div className="stats-item-value">{inProgressCount}</div>
          <div className="stats-item-label">In Progress</div>
        </div>
        <div className="stats-item" style={{ gridColumn: "span 2" }}>
          <div className="stats-item-value">{pendingCount}</div>
          <div className="stats-item-label">Pending</div>
        </div>
      </div>
      <div className="stats-progress">
        <div className="stats-progress-header">
          <span>Overall Progress</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="stats-progress-bar">
          <div
            className="stats-progress-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

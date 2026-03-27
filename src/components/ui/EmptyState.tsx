import { FilterIcon } from "lucide-react";

export const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <FilterIcon size={32} color="#9ca3af" />
      </div>
      <h3 className="empty-state-title">No tasks found</h3>
      <p className="empty-state-description">
        Try adjusting your filters or create a new task
      </p>
    </div>
  );
};

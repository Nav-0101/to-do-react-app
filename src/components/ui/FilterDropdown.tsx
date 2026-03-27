import { useState } from "react";
import {
  FilterIcon,
  AlertCircle,
  Clock,
  CheckCircle2,
  ChevronDown,
  X,
} from "lucide-react";
import {
  FilterDropdownProps,
  FilterOption,
  TaskStatus,
} from "../../types/task";

export const FilterDropdown = ({
  activeFilters,
  onFilterChange,
  tasks,
}: FilterDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const inProgressCount = tasks.filter(
    (t) => t.status === "in-progress"
  ).length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const totalCount = tasks.length;

  const filterOptions: FilterOption[] = [
    { id: "all", label: "All Tasks", count: totalCount, icon: FilterIcon },
    { id: "pending", label: "Pending", count: pendingCount, icon: AlertCircle },
    {
      id: "in-progress",
      label: "In Progress",
      count: inProgressCount,
      icon: Clock,
    },
    {
      id: "completed",
      label: "Completed",
      count: completedCount,
      icon: CheckCircle2,
    },
  ];

  const getSelectedLabel = (): string => {
    if (activeFilters.length === 0 || activeFilters.includes("all")) {
      return "All Tasks";
    }
    const labels = activeFilters
      .map((f) => filterOptions.find((opt) => opt.id === f)?.label)
      .filter((label): label is string => Boolean(label));
    return labels.join(", ") || "All Tasks";
  };

  const handleFilterToggle = (filterId: TaskStatus | "all") => {
    if (filterId === "all") {
      onFilterChange(["all"]);
    } else {
      let newFilters = activeFilters.includes("all") ? [] : [...activeFilters];

      if (newFilters.includes(filterId)) {
        newFilters = newFilters.filter((f) => f !== filterId);
      } else {
        newFilters = [...newFilters, filterId];
      }

      if (newFilters.length === 0) {
        newFilters = ["all"];
      }

      onFilterChange(newFilters);
    }
    setIsOpen(false);
  };

  const clearFilters = () => {
    onFilterChange(["all"]);
  };

  return (
    <div className="filter-section">
      <label className="filter-label">
        <FilterIcon size={16} color="#034EA2" />
        Filter by Status:
      </label>

      <div className="filter-dropdown-wrapper">
        <button
          className={`filter-dropdown ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <FilterIcon size={16} className="filter-dropdown-icon" />
          <span className="filter-dropdown-text">{getSelectedLabel()}</span>
          <ChevronDown size={16} className="filter-dropdown-icon" />
        </button>

        {isOpen && (
          <div className="filter-dropdown-menu">
            {filterOptions.map((option) => {
              const Icon = option.icon;
              const isActive = activeFilters.includes("all")
                ? option.id === "all"
                : activeFilters.includes(option.id);

              return (
                <div
                  key={option.id}
                  className={`filter-dropdown-item ${isActive ? "active" : ""}`}
                  onClick={() => handleFilterToggle(option.id)}
                >
                  <div className="filter-dropdown-item-icon">
                    <Icon size={16} />
                    <span>{option.label}</span>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <span className="filter-dropdown-count">
                      {option.count}
                    </span>
                    {isActive && (
                      <CheckCircle2
                        size={16}
                        className="filter-dropdown-item-check"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {activeFilters.length > 0 && !activeFilters.includes("all") && (
        <button className="filter-chip" onClick={clearFilters}>
          Clear Filters
          <X size={14} className="filter-chip-remove" />
        </button>
      )}
    </div>
  );
};

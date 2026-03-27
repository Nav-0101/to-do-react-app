import { LucideIcon } from "lucide-react";

export type TaskStatus = "pending" | "in-progress" | "completed";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  date: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
}

export interface FormErrors {
  title?: string;
}

export interface TaskUpdates extends Partial<TaskFormData> {}

export interface TaskStore {
  tasks: Task[];
  addTask: (task: TaskFormData) => void;
  deleteTask: (id: number) => void;
  updateTask: (id: number, updates: TaskUpdates) => void;
  toggleStatus: (id: number) => void;
}

export interface StatusBadgeProps {
  status: TaskStatus;
}

export interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

export interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

export interface FilterOption {
  id: TaskStatus | "all";
  label: string;
  count: number;
  icon: LucideIcon;
}

export interface FilterDropdownProps {
  activeFilters: (TaskStatus | "all")[];
  onFilterChange: (filters: (TaskStatus | "all")[]) => void;
  tasks: Task[];
}

export interface TaskGroupProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  defaultOpen?: boolean;
  icon: LucideIcon;
}

export interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onSave: (taskData: TaskFormData) => void;
}

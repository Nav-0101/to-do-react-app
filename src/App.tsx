import { useState, ChangeEvent } from "react";
import "./styles/globals.css";
import { Plus, CheckCircle2, Clock, AlertCircle, X } from "lucide-react";
import {
  TaskStatus,
  Task,
  TaskFormData,
  TaskStore,
  SearchBarProps,
} from "./types/task";
import { useTaskStore } from "./store/useTaskStore";
import { Header } from "./components/layouts/Header";
import { EmptyState } from "./components/ui/EmptyState";
import { ProductivityStats } from "./components/ui/ProductivityStats";
import { TaskGroup } from "./components/ui/TaskGroup";
import { TaskModal } from "./components/ui/TaskModal";
import { FilterDropdown } from "./components/ui/FilterDropdown";
import { SearchBar } from "./components/ui/SearchBar";

export default function App() {
  // Zustand store
  const tasks = useTaskStore((state: TaskStore) => state.tasks);
  const addTask = useTaskStore((state: TaskStore) => state.addTask);
  const updateTask = useTaskStore((state: TaskStore) => state.updateTask);
  const deleteTask = useTaskStore((state: TaskStore) => state.deleteTask);
  const toggleStatus = useTaskStore((state: TaskStore) => state.toggleStatus);

  // Local state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<(TaskStatus | "all")[]>([
    "all",
  ]);

  // Handle Add Click
  const handleAddClick = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // Handle Update Click
  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Handle Add/Update Task
  const handleSaveTask = (taskData: TaskFormData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  // Handle Delete Task
  const handleDeleteTask = (id: number) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  // Handle Filter Dropdown
  const handleFilterChange = (filters: (TaskStatus | "all")[]) => {
    setActiveFilters(filters);
  };

  // Check if a task group should be shown based on active filters
  const shouldShowGroup = (status: TaskStatus): boolean => {
    return activeFilters?.includes("all") || activeFilters?.includes(status);
  };

  // Filter tasks based on search and active filters
  const getFilteredTasks = (): Task[] => {
    let filtered = tasks;

    // Hsndle status filters
    if (!activeFilters.includes("all")) {
      filtered = filtered.filter((task) => activeFilters.includes(task.status));
    }

    // Handle search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <>
      <div className="app-container">
        <Header />
        <main className="header-content" style={{ paddingTop: 32 }}>
          <div className="search-filter-bar">
            <div className="search-filter-top">
              {/* Search */}
              <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />

              {/* Add New Task CTA */}
              <div className="search-actions">
                <button onClick={handleAddClick} className="btn btn-primary">
                  <Plus size={18} />
                  New Task
                </button>
              </div>
            </div>
            {/* Filter Dropdown */}
            <FilterDropdown
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              tasks={tasks}
            />
          </div>

          {/* Task Groups */}
          <div className="task-groups-container">
            <div>
              {shouldShowGroup("in-progress") && (
                <TaskGroup
                  title="In Progress"
                  status="in-progress"
                  tasks={filteredTasks}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteTask}
                  onToggle={toggleStatus}
                  icon={Clock}
                />
              )}
              {shouldShowGroup("pending") && (
                <TaskGroup
                  title="Pending"
                  status="pending"
                  tasks={filteredTasks}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteTask}
                  onToggle={toggleStatus}
                  icon={AlertCircle}
                  defaultOpen={true}
                />
              )}
            </div>
            <div>
              {shouldShowGroup("completed") && (
                <TaskGroup
                  title="Completed"
                  status="completed"
                  tasks={filteredTasks}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteTask}
                  onToggle={toggleStatus}
                  icon={CheckCircle2}
                  defaultOpen={false}
                />
              )}

              {/* Stats Card */}
              <ProductivityStats />
            </div>
          </div>

          {/* Show empty state if no tasks match filters */}
          {!shouldShowGroup("pending") &&
            !shouldShowGroup("in-progress") &&
            !shouldShowGroup("completed") && <EmptyState />}
        </main>

        {/* Floating Action Button for Mobile */}
        <button onClick={handleAddClick} className="fab">
          <Plus size={28} />
        </button>

        {/* Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          task={editingTask}
          onSave={handleSaveTask}
        />
      </div>
    </>
  );
}

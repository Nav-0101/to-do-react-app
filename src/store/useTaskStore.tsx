import { create } from "zustand";
import { persist, PersistOptions } from "zustand/middleware";
import {
  TaskStore,
  Task,
  TaskFormData,
  TaskUpdates,
  TaskStatus,
} from "../types/task";

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [
        {
          id: 1,
          title: "Lorem Ipsum",
          description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
          status: "in-progress",
          date: "Wed 31, July 2024",
        },
        {
          id: 2,
          title: "Design System Review",
          description: "Review the new color palette and typography scale.",
          status: "pending",
          date: "Wed 31, July 2024",
        },
        {
          id: 3,
          title: "Client Meeting",
          description: "Discuss project requirements and timeline.",
          status: "completed",
          date: "Tue 30, July 2024",
        },
        {
          id: 4,
          title: "Update Documentation",
          description: "Update the API documentation with new endpoints.",
          status: "pending",
          date: "Mon 29, July 2024",
        },
      ],
      addTask: (task: TaskFormData) =>
        set((state) => {
          const newTask: Task = {
            ...task,
            id: Date.now(),
            date: new Date().toLocaleDateString("en-US", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric",
            }),
          };
          return { tasks: [...state.tasks, newTask] };
        }),
      deleteTask: (id: number) =>
        set((state) => ({
          tasks: state.tasks.filter((t: Task) => t.id !== id),
        })),
      updateTask: (id: number, updates: TaskUpdates) =>
        set((state) => ({
          tasks: state.tasks.map((t: Task) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),
      toggleStatus: (id: number) =>
        set((state) => ({
          tasks: state.tasks.map((t: Task) => {
            if (t.id === id) {
              const nextStatus: TaskStatus =
                t.status === "pending"
                  ? "in-progress"
                  : t.status === "in-progress"
                  ? "completed"
                  : "pending";
              return { ...t, status: nextStatus };
            }
            return t;
          }),
        })),
    }),
    {
      name: "todo-list-app",
    } as PersistOptions<TaskStore>
  )
);

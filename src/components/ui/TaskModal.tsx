import { useState, useEffect, FormEvent, ChangeEvent, useRef } from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import {
  FormErrors,
  TaskFormData,
  TaskModalProps,
  TaskStatus,
} from "../../types/task";

export const TaskModal = ({
  isOpen,
  onClose,
  task,
  onSave,
}: TaskModalProps) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    status: "pending",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: "pending",
      });
    }
    setErrors({});
  }, [task, isOpen]);

  // Dynamic handler for form fields
  const handleFieldChange = <K extends keyof TaskFormData>(
    field: K,
    value: TaskFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (field === "title" && value.toString().trim()) {
      setErrors((prev) => ({ ...prev, title: undefined }));
    }
  };

  if (!isOpen) return null;

  const validate = () => {
    if (!formData.title.trim()) {
      setErrors({ title: "Title is required" });
      inputRefs.current["title"]?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-title">
            <button
              onClick={onClose}
              style={{
                display: "flex",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,0.8)",
              }}
            >
              <ArrowLeft size={20} />
            </button>
            <h2 className="modal-header-text">
              {task ? "Edit Task" : "Add Task"}
            </h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label className="form-label">Title{!task ? "*" : ""}</label>
            <input
              ref={(el) => (inputRefs.current["title"] = el)}
              type="text"
              name="title"
              value={formData.title}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleFieldChange("title", e.target.value)
              }
              placeholder="Enter the title"
              className={`form-input ${errors.title ? "input-error" : ""}`}
              autoFocus
            />
            {errors.title && (
              <div className="form-error">
                <AlertCircle size={12} />
                {errors.title}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                handleFieldChange("description", e.target.value)
              }
              placeholder="Enter the description"
              rows={3}
              className="form-input form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                handleFieldChange("status", e.target.value as TaskStatus)
              }
              className="form-input form-select"
            >
              <option value="pending">⚪ Pending</option>
              <option value="in-progress">🟡 In Progress</option>
              <option value="completed">🟢 Completed</option>
            </select>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {task ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

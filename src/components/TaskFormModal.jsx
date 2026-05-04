import React, { useEffect, useMemo, useState } from "react";
import { useTasks } from "../context/TaskContext";

function getInitialState(task) {
  if (!task) {
    return {
      title: "",
      description: "",
      status: "Pending",
      dueDate: ""
    };
  }

  return {
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.dueDate
  };
}

export default function TaskFormModal({ isOpen, onClose, editingTask }) {
  const { addTask, updateTask, statusOptions } = useTasks();
  const [formData, setFormData] = useState(getInitialState(editingTask));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Resetting the form on modal mode switch avoids stale values between edits/creates.
    setFormData(getInitialState(editingTask));
    setErrors({});
  }, [editingTask, isOpen]);

  const isEditing = Boolean(editingTask);
  const modalTitle = useMemo(
    () => (isEditing ? "Edit Task" : "Create Task"),
    [isEditing]
  );

  if (!isOpen) return null;

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) {
      nextErrors.title = "Title is required.";
    }
    if (!formData.dueDate) {
      nextErrors.dueDate = "Due date is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (isEditing) {
      updateTask(editingTask.id, formData);
    } else {
      addTask(formData);
    }

    onClose();
  };

  return (
    <div className="modal-overlay" role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-modal-title"
      >
        <div className="modal-header">
          <h3 id="task-form-modal-title">{modalTitle}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            x
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label>
            Title *
            <input
              type="text"
              value={formData.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="e.g. Prepare release checklist"
            />
            {errors.title ? <span className="error-text">{errors.title}</span> : null}
          </label>

          <label>
            Description
            <textarea
              rows={4}
              value={formData.description}
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="Add extra context for this task..."
            />
          </label>

          <div className="form-row">
            <label>
              Status
              <select
                value={formData.status}
                onChange={(event) => updateField("status", event.target.value)}
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Due Date *
              <input
                type="date"
                value={formData.dueDate}
                onChange={(event) => updateField("dueDate", event.target.value)}
              />
              {errors.dueDate ? (
                <span className="error-text">{errors.dueDate}</span>
              ) : null}
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              {isEditing ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

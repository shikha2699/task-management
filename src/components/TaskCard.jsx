import React from "react";
import { useTasks } from "../context/TaskContext";

function getStatusClass(status) {
  if (status === "Completed") return "status-pill completed";
  if (status === "In Progress") return "status-pill progress";
  return "status-pill pending";
}

export default function TaskCard({ task, onEdit }) {
  const { deleteTask } = useTasks();

  return (
    <article className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={getStatusClass(task.status)}>{task.status}</span>
      </div>

      <p className="task-description">{task.description || "No description provided."}</p>

      <p className="task-due-date">
        Due: <strong>{new Date(task.dueDate).toLocaleDateString()}</strong>
      </p>

      <div className="task-actions">
        <button type="button" className="secondary-btn" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button
          type="button"
          className="danger-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

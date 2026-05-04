import React from "react";
import TaskCard from "./TaskCard";

export default function TaskGrid({ tasks, onCreateClick, onEditClick }) {
  return (
    <section className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEditClick} />
      ))}
      <button className="quick-add-card" type="button" onClick={onCreateClick}>
        + Add another task
      </button>
    </section>
  );
}

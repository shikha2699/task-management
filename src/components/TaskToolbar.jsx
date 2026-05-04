import React from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskToolbar({ onCreateClick }) {
  const {
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    statusOptions,
    visibleTasks
  } = useTasks();

  return (
    <section className="toolbar">
      <div className="toolbar-left">
        <h2>Tasks</h2>
        <p>{visibleTasks.length} task(s) in view</p>
      </div>

      <div className="toolbar-controls">
        <label>
          Filter
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label>
          Sort by due date
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="asc">Earliest first</option>
            <option value="desc">Latest first</option>
          </select>
        </label>

        <button className="primary-btn" type="button" onClick={onCreateClick}>
          Add Task
        </button>
      </div>
    </section>
  );
}

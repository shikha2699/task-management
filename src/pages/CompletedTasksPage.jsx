import React, { useMemo } from "react";
import EmptyState from "../ui/EmptyState";
import TaskGrid from "../components/TaskGrid";
import { TASK_STATUS, useTasks } from "../context/TaskContext";

export default function CompletedTasksPage({ onCreateClick, onEditClick }) {
  const { visibleTasks } = useTasks();
  const completedTasks = useMemo(
    // Route-aware filtering keeps toolbar filters/sorting reusable for the completed view.
    () => visibleTasks.filter((task) => task.status === TASK_STATUS.COMPLETED),
    [visibleTasks]
  );

  if (!completedTasks.length) {
    return <EmptyState message="No completed tasks match your current filters." />;
  }

  return (
    <TaskGrid
      tasks={completedTasks}
      onCreateClick={onCreateClick}
      onEditClick={onEditClick}
    />
  );
}

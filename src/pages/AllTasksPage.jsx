import React from "react";
import EmptyState from "../ui/EmptyState";
import TaskGrid from "../components/TaskGrid";
import { useTasks } from "../context/TaskContext";

export default function AllTasksPage({ onCreateClick, onEditClick }) {
  const { visibleTasks } = useTasks();

  if (!visibleTasks.length) {
    return <EmptyState message="No tasks found. Create one to get started." />;
  }

  return (
    <TaskGrid tasks={visibleTasks} onCreateClick={onCreateClick} onEditClick={onEditClick} />
  );
}

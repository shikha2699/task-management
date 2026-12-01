import EmptyState from "../ui/EmptyState";
import TaskGrid from "../components/TaskGrid";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../context/taskTypes";

interface AllTasksPageProps {
  onCreateClick: () => void;
  onEditClick: (task: Task) => void;
}

export default function AllTasksPage({ onCreateClick, onEditClick }: AllTasksPageProps) {
  const { visibleTasks } = useTasks();

  if (!visibleTasks.length) {
    return <EmptyState message="No tasks found. Create one to get started." />;
  }

  return <TaskGrid tasks={visibleTasks} onCreateClick={onCreateClick} onEditClick={onEditClick} />;
}

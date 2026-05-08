import TaskCard from "./TaskCard";
import type { Task } from "../context/taskTypes";

interface TaskGridProps {
  tasks: Task[];
  onCreateClick: () => void;
  onEditClick: (task: Task) => void;
}

export default function TaskGrid({ tasks, onCreateClick, onEditClick }: TaskGridProps) {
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

import { useTasks } from "../context/TaskContext";
import { TASK_STATUS } from "../context/taskConstants";
import type { Task } from "../context/taskTypes";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

function getStatusClass(status: Task["status"]): string {
  if (status === TASK_STATUS.COMPLETED) return "status-pill completed";
  if (status === TASK_STATUS.IN_PROGRESS) return "status-pill progress";
  return "status-pill pending";
}

export default function TaskCard({ task, onEdit }: TaskCardProps) {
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
        <button type="button" className="danger-btn" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

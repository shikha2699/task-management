import { TASK_STORAGE_KEY } from "./taskConstants";
import type { Task } from "./taskTypes";

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") {
    return false;
  }

  const task = value as Record<string, unknown>;
  // Runtime shape checks protect the app from malformed localStorage data.
  return (
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.description === "string" &&
    typeof task.status === "string" &&
    typeof task.dueDate === "string"
  );
}

export function readPersistedTasks({ fallbackTasks }: { fallbackTasks: Task[] }): Task[] {
  try {
    const persistedTasks = localStorage.getItem(TASK_STORAGE_KEY);
    if (!persistedTasks) {
      return fallbackTasks;
    }

    const parsedTasks: unknown = JSON.parse(persistedTasks);
    if (!Array.isArray(parsedTasks)) {
      return fallbackTasks;
    }

    return parsedTasks.filter(isTask);
  } catch (error) {
    console.warn("[TaskContext] Failed to parse persisted tasks", error);
    return fallbackTasks;
  }
}

export function writePersistedTasks(tasks: Task[]): void {
  // Persisting every state change keeps task data durable across browser refreshes.
  localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
}

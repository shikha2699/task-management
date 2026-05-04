import { TASK_STORAGE_KEY } from "./taskConstants";

export function readPersistedTasks({ fallbackTasks }) {
  try {
    const persistedTasks = localStorage.getItem(TASK_STORAGE_KEY);
    if (!persistedTasks) {
      return fallbackTasks;
    }

    const parsedTasks = JSON.parse(persistedTasks);
    if (!Array.isArray(parsedTasks)) {
      return fallbackTasks;
    }

    // Guarding the persisted shape prevents malformed local data from crashing the app.
    return parsedTasks.filter(
      (task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.title === "string" &&
        typeof task.status === "string" &&
        typeof task.dueDate === "string"
    );
  } catch (error) {
    console.warn("[TaskContext] Failed to parse persisted tasks", error);
    return fallbackTasks;
  }
}

export function writePersistedTasks(tasks) {
  // Persisting every state change keeps task data durable across browser refreshes.
  localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
}

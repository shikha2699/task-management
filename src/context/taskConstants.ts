import type { TaskStatus } from "./taskTypes";

export const TASK_STATUS: Record<"PENDING" | "IN_PROGRESS" | "COMPLETED", TaskStatus> = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed"
};

export const STATUS_OPTIONS: TaskStatus[] = Object.values(TASK_STATUS);

export const TASK_STORAGE_KEY = "task-dashboard.tasks.v1";

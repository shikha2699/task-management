export type TaskStatus = "Pending" | "In Progress" | "Completed";

export type SortOrder = "asc" | "desc";

export type StatusFilter = "All" | TaskStatus;

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

export type TaskInput = Omit<Task, "id">;

export type TaskErrors = Partial<Record<"title" | "dueDate", string>>;

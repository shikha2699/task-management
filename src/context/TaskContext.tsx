import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STATUS_OPTIONS, TASK_STATUS } from "./taskConstants";
import { readPersistedTasks, writePersistedTasks } from "./taskPersistence";
import type { SortOrder, StatusFilter, Task, TaskInput, TaskStatus } from "./taskTypes";

interface TaskContextValue {
  tasks: Task[];
  visibleTasks: Task[];
  statusCounts: Record<TaskStatus, number>;
  statusFilter: StatusFilter;
  setStatusFilter: (value: StatusFilter) => void;
  sortOrder: SortOrder;
  setSortOrder: (value: SortOrder) => void;
  addTask: (taskPayload: TaskInput) => void;
  updateTask: (taskId: string, updatedPayload: TaskInput) => void;
  deleteTask: (taskId: string) => void;
  statusOptions: TaskStatus[];
}

const TaskContext = createContext<TaskContextValue | null>(null);

const createSeedTasks = (): Task[] => [
  {
    id: crypto.randomUUID(),
    title: "Draft sprint goals",
    description: "Align engineering and product priorities for this week.",
    status: TASK_STATUS.PENDING,
    dueDate: "2026-05-08"
  },
  {
    id: crypto.randomUUID(),
    title: "API integration review",
    description: "Validate response contracts and retry strategy.",
    status: TASK_STATUS.IN_PROGRESS,
    dueDate: "2026-05-05"
  },
  {
    id: crypto.randomUUID(),
    title: "Ship dashboard MVP",
    description: "Finalize core UX and run smoke tests.",
    status: TASK_STATUS.COMPLETED,
    dueDate: "2026-05-03"
  }
];

function getInitialTasks(): Task[] {
  return readPersistedTasks({ fallbackTasks: createSeedTasks() });
}

interface TaskProviderProps {
  children: ReactNode;
}

export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  useEffect(() => {
    writePersistedTasks(tasks);
  }, [tasks]);

  const addTask = (taskPayload: TaskInput) => {
    // Keeping logs explicit helps trace data flow while debugging task mutations.
    console.debug("[TaskContext] addTask called", taskPayload);
    setTasks((currentTasks) => [...currentTasks, { ...taskPayload, id: crypto.randomUUID() }]);
  };

  const updateTask = (taskId: string, updatedPayload: TaskInput) => {
    // This targeted log helps identify stale IDs or incorrectly shaped updates.
    console.debug("[TaskContext] updateTask called", { taskId, updatedPayload });
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? { ...task, ...updatedPayload } : task))
    );
  };

  const deleteTask = (taskId: string) => {
    // Deletion is irreversible in UI, so logging is useful during support/debug.
    console.debug("[TaskContext] deleteTask called", { taskId });
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const statusCounts = useMemo<Record<TaskStatus, number>>(() => {
    const counts: Record<TaskStatus, number> = {
      [TASK_STATUS.PENDING]: 0,
      [TASK_STATUS.IN_PROGRESS]: 0,
      [TASK_STATUS.COMPLETED]: 0
    };
    tasks.forEach((task) => {
      counts[task.status] += 1;
    });
    return counts;
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const filteredTasks =
      statusFilter === "All" ? tasks : tasks.filter((task) => task.status === statusFilter);

    return [...filteredTasks].sort((a, b) => {
      const aTime = new Date(a.dueDate).getTime();
      const bTime = new Date(b.dueDate).getTime();
      return sortOrder === "asc" ? aTime - bTime : bTime - aTime;
    });
  }, [tasks, statusFilter, sortOrder]);

  const value: TaskContextValue = {
    tasks,
    visibleTasks,
    statusCounts,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    addTask,
    updateTask,
    deleteTask,
    statusOptions: STATUS_OPTIONS
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks(): TaskContextValue {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within TaskProvider");
  }
  return context;
}

// Re-exporting keeps existing imports stable while the store is modularized.
export { TASK_STATUS };

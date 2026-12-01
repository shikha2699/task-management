import { TASK_STATUS, useTasks } from "../context/TaskContext";

interface StatCardProps {
  label: string;
  count: number;
  tone: "pending" | "progress" | "completed";
}

function StatCard({ label, count, tone }: StatCardProps) {
  return (
    <article className={`stat-card ${tone}`}>
      <p className="stat-label">{label}</p>
      <p className="stat-count">{count}</p>
    </article>
  );
}

export default function SummaryCards() {
  const { statusCounts } = useTasks();

  return (
    <section className="summary-grid">
      <StatCard label={TASK_STATUS.PENDING} count={statusCounts[TASK_STATUS.PENDING]} tone="pending" />
      <StatCard
        label={TASK_STATUS.IN_PROGRESS}
        count={statusCounts[TASK_STATUS.IN_PROGRESS]}
        tone="progress"
      />
      <StatCard
        label={TASK_STATUS.COMPLETED}
        count={statusCounts[TASK_STATUS.COMPLETED]}
        tone="completed"
      />
    </section>
  );
}

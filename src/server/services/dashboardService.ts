import { prisma } from "@/lib/db";
import { isOverdue } from "@/lib/tasks";

// Counts for the dashboard: tasks by status, plus overdue items
// (due before today and not done).
export async function getDashboardSummary(now: Date = new Date()) {
  const [tasks, projectCount] = await Promise.all([
    prisma.task.findMany({ select: { status: true, dueDate: true } }),
    prisma.project.count(),
  ]);

  const byStatus: Record<string, number> = { todo: 0, in_progress: 0, done: 0 };
  let overdue = 0;

  for (const task of tasks) {
    byStatus[task.status] = (byStatus[task.status] ?? 0) + 1;
    if (isOverdue(task, now)) {
      overdue += 1;
    }
  }

  return {
    totalTasks: tasks.length,
    projectCount,
    byStatus,
    overdue,
  };
}

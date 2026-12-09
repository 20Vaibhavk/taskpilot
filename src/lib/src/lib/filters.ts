import { isOverdue, type TaskLike } from "./tasks";

export interface TaskFilter {
  search?: string;
  status?: string;
  priority?: string;
  tag?: string;
  overdue?: boolean;
}

// Pure in-memory filtering. Tasks and a filter go in, filtered tasks come
// out. No database, no side effects, so the tests run in milliseconds.
// If the data grows, the same rules can move into a Prisma where clause.
export function filterTasks<T extends TaskLike>(tasks: T[], filter: TaskFilter, now: Date): T[] {
  const query = filter.search?.trim().toLowerCase() ?? "";

  return tasks.filter((task) => {
    if (query) {
      const inTitle = task.title.toLowerCase().includes(query);
      const inDescription = (task.description ?? "").toLowerCase().includes(query);
      if (!inTitle && !inDescription) {
        return false;
      }
    }
    if (filter.status && task.status !== filter.status) {
      return false;
    }
    if (filter.priority && task.priority !== filter.priority) {
      return false;
    }
    if (filter.tag && !(task.tags ?? []).some((tag) => tag.name === filter.tag)) {
      return false;
    }
    // Overdue means: there is a due date, it is before now, and the status is not done.
    if (filter.overdue && !isOverdue(task, now)) {
      return false;
    }
    return true;
  });
}

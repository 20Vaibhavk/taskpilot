// Pure helpers and shared constants for tasks. No database access here.

export const TASK_STATUSES = ["todo", "in_progress", "done"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const TASK_PRIORITIES = ["low", "medium", "high"] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export const STATUS_LABELS: Record<string, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

export interface TaskLike {
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  tags?: { name: string }[];
}

function dayUtc(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

// A task is overdue when its due date is before today and it is not done.
// A task due today is not overdue, and a task with no due date is never overdue.
export function isOverdue(task: { dueDate: Date | null; status: string }, now: Date): boolean {
  if (!task.dueDate || task.status === "done") {
    return false;
  }
  return dayUtc(task.dueDate) < dayUtc(now);
}

// Format a due date for display. The locale and time zone are fixed so the
// server and the browser always produce exactly the same string, which keeps
// server-rendered HTML and client hydration in sync.
export function formatDueDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

// Tag names are normalized before they are stored: trimmed and lowercased.
// "Urgent", " urgent", and "URGENT" all refer to the same tag.
export function normalizeTagName(name: string): string {
  return name.trim().toLowerCase();
}

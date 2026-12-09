import { formatDueDate } from "@/lib/tasks";

export function DueDate({ dueDate, overdue }: { dueDate: Date | null; overdue: boolean }) {
  if (!dueDate) {
    return null;
  }

  return (
    <span className={`text-xs ${overdue ? "font-medium text-red-600" : "text-gray-500"}`}>
      Due {formatDueDate(dueDate)}
      {overdue ? " (overdue)" : ""}
    </span>
  );
}

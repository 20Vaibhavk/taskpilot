import { deleteTaskAction, markTaskDoneAction } from "@/app/tasks/actions";
import { isOverdue, STATUS_LABELS } from "@/lib/tasks";
import { DueDate } from "./DueDate";

const PRIORITY_DOT: Record<string, string> = {
  high: "bg-red-500",
  medium: "bg-amber-400",
  low: "bg-gray-300",
};

interface TaskCardProps {
  task: {
    id: number;
    title: string;
    description: string | null;
    status: string;
    priority: string;
    dueDate: Date | null;
    tags: { name: string }[];
    project: { name: string };
  };
}

export function TaskCard({ task }: TaskCardProps) {
  const overdue = isOverdue(task, new Date());
  const priorityLabel = `${task.priority[0].toUpperCase()}${task.priority.slice(1)}`;

  return (
    <article className="h-full rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium text-gray-900">{task.title}</h3>
        <span className="flex shrink-0 items-center gap-1.5 text-xs text-gray-500">
          <span
            aria-hidden="true"
            className={`inline-block h-2 w-2 rounded-full ${PRIORITY_DOT[task.priority] ?? "bg-gray-300"}`}
          />
          <span>
            {priorityLabel}
            <span className="sr-only"> priority</span>
          </span>
        </span>
      </div>

      {task.description ? <p className="mt-1 text-sm text-gray-600">{task.description}</p> : null}

      {task.tags.length > 0 ? (
        <ul aria-label="Tags" className="mt-2 flex flex-wrap gap-1">
          {task.tags.map((tag) => (
            <li key={tag.name} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
              {tag.name}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-3 flex items-center justify-between gap-2 text-xs text-gray-500">
        <span>
          {task.project.name} · {STATUS_LABELS[task.status] ?? task.status}
        </span>
        <DueDate dueDate={task.dueDate} overdue={overdue} />
      </div>

      <div className="mt-3 flex gap-2 border-t border-gray-100 pt-3">
        {task.status !== "done" ? (
          <form action={markTaskDoneAction}>
            <input type="hidden" name="taskId" value={task.id} />
            <button type="submit" className="text-xs font-medium text-gray-700 underline hover:text-gray-900">
              Mark done
            </button>
          </form>
        ) : null}
        <form action={deleteTaskAction}>
          <input type="hidden" name="taskId" value={task.id} />
          <button type="submit" className="text-xs font-medium text-red-600 underline hover:text-red-800">
            Delete
          </button>
        </form>
      </div>
    </article>
  );
}

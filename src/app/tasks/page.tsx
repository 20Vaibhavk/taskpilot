import { listTasks } from "@/server/services/taskService";
import { listProjects } from "@/server/services/projectService";
import type { TaskFilter } from "@/lib/filters";
import { FilterBar } from "@/components/FilterBar";
import { TaskCard } from "@/components/TaskCard";
import { TaskForm } from "@/components/TaskForm";

export const dynamic = "force-dynamic";

function asString(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filter: TaskFilter = {
    search: asString(params.search),
    status: asString(params.status),
    priority: asString(params.priority),
    tag: asString(params.tag),
    overdue: params.overdue === "true" ? true : undefined,
  };

  const [tasks, projects] = await Promise.all([listTasks(filter), listProjects()]);

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <p className="text-sm text-gray-500">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </p>
      </div>

      <FilterBar
        initial={{
          search: filter.search ?? "",
          status: filter.status ?? "",
          priority: filter.priority ?? "",
          overdue: filter.overdue ?? false,
        }}
      />

      <TaskForm projects={projects.map((project) => ({ id: project.id, name: project.name }))} />

      {tasks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500">
          No tasks match these filters.
        </p>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

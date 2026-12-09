import { createTaskAction } from "@/app/tasks/actions";
import { TASK_PRIORITIES } from "@/lib/tasks";

interface TaskFormProps {
  projects: { id: number; name: string }[];
}

export function TaskForm({ projects }: TaskFormProps) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-900">New task</h2>
      <form action={createTaskAction} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="task-title" className="text-xs font-medium text-gray-600">
            Title
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            required
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="task-project" className="text-xs font-medium text-gray-600">
            Project
          </label>
          <select
            id="task-project"
            name="projectId"
            required
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="task-priority" className="text-xs font-medium text-gray-600">
            Priority
          </label>
          <select
            id="task-priority"
            name="priority"
            defaultValue="medium"
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          >
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority[0].toUpperCase() + priority.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="task-duedate" className="text-xs font-medium text-gray-600">
            Due date (optional)
          </label>
          <input
            id="task-duedate"
            name="dueDate"
            type="date"
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="task-tags" className="text-xs font-medium text-gray-600">
            Tags (comma separated, optional)
          </label>
          <input
            id="task-tags"
            name="tags"
            type="text"
            placeholder="urgent, bug"
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1 sm:col-span-2 lg:col-span-3">
          <label htmlFor="task-description" className="text-xs font-medium text-gray-600">
            Description (optional)
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={2}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          />
        </div>

        <div>
          <button
            type="submit"
            className="rounded-md bg-gray-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
          >
            Add task
          </button>
        </div>
      </form>
    </section>
  );
}

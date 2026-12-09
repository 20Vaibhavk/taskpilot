import { listProjects } from "@/server/services/projectService";
import { createProjectAction, deleteProjectAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await listProjects();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Projects</h1>

      <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-900">New project</h2>
        <form action={createProjectAction} className="mt-3 flex items-end gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="project-name" className="text-xs font-medium text-gray-600">
              Name
            </label>
            <input
              id="project-name"
              name="name"
              type="text"
              required
              className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-md bg-gray-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
          >
            Add project
          </button>
        </form>
      </section>

      <ul className="grid gap-4 lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-medium text-gray-900">{project.name}</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {project._count.tasks} {project._count.tasks === 1 ? "task" : "tasks"}
                </p>
              </div>
              {project._count.tasks === 0 ? (
                <form action={deleteProjectAction}>
                  <input type="hidden" name="projectId" value={project.id} />
                  <button type="submit" className="text-xs font-medium text-red-600 underline hover:text-red-800">
                    Delete
                  </button>
                </form>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

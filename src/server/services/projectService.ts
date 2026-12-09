import { prisma } from "@/lib/db";

export async function listProjects() {
  return prisma.project.findMany({
    include: { _count: { select: { tasks: true } } },
    orderBy: { createdAt: "asc" },
  });
}

export async function createProject(name: string) {
  return prisma.project.create({ data: { name } });
}

// Deleting a project that still has tasks is blocked by the spec:
// move or delete its tasks first.
export async function deleteProject(id: number) {
  const taskCount = await prisma.task.count({ where: { projectId: id } });
  if (taskCount > 0) {
    throw new Error(
      `This project still has ${taskCount} task${taskCount === 1 ? "" : "s"}. Move or delete them first.`,
    );
  }
  return prisma.project.delete({ where: { id } });
}

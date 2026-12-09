import { prisma } from "@/lib/db";
import { filterTasks, type TaskFilter } from "@/lib/filters";
import { normalizeTagName } from "@/lib/tasks";

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: Date | null;
  projectId: number;
  tags?: string[];
}

// Reads: fetch tasks with their tags and project, then apply the pure
// filter rules from src/lib/filters.ts.
export async function listTasks(filter: TaskFilter = {}, now: Date = new Date()) {
  const tasks = await prisma.task.findMany({
    include: { tags: true, project: true },
    orderBy: [{ dueDate: "asc" }, { createdAt: "asc" }],
  });
  return filterTasks(tasks, filter, now);
}

export async function getTask(id: number) {
  return prisma.task.findUnique({
    where: { id },
    include: { tags: true, project: true },
  });
}

// Writes: create a task, connecting existing tags or creating new ones.
// Tag names are normalized first, so "Urgent" and " urgent " are the same
// tag instead of a unique-constraint error.
export async function createTask(input: CreateTaskInput) {
  const tagNames = [...new Set((input.tags ?? []).map(normalizeTagName).filter(Boolean))];

  return prisma.task.create({
    data: {
      title: input.title,
      description: input.description ?? null,
      status: input.status ?? "todo",
      priority: input.priority ?? "medium",
      dueDate: input.dueDate ?? null,
      project: { connect: { id: input.projectId } },
      tags: {
        connectOrCreate: tagNames.map((name) => ({
          where: { name },
          create: { name },
        })),
      },
    },
    include: { tags: true, project: true },
  });
}

export async function updateTaskStatus(id: number, status: string) {
  return prisma.task.update({
    where: { id },
    data: { status },
  });
}

export async function deleteTask(id: number) {
  return prisma.task.delete({ where: { id } });
}

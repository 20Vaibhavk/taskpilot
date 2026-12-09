"use server";

import { revalidatePath } from "next/cache";
import { createTask, deleteTask, updateTaskStatus } from "@/server/services/taskService";

function revalidateTasks() {
  revalidatePath("/tasks");
  revalidatePath("/");
}

export async function createTaskAction(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priority = String(formData.get("priority") ?? "medium");
  const dueDateRaw = String(formData.get("dueDate") ?? "");
  const projectId = Number(formData.get("projectId"));
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  if (!title || !Number.isInteger(projectId)) {
    return;
  }

  await createTask({
    title,
    description: description || undefined,
    priority,
    dueDate: dueDateRaw ? new Date(`${dueDateRaw}T00:00:00.000Z`) : null,
    projectId,
    tags,
  });
  revalidateTasks();
}

export async function markTaskDoneAction(formData: FormData) {
  const taskId = Number(formData.get("taskId"));
  if (!Number.isInteger(taskId)) {
    return;
  }
  await updateTaskStatus(taskId, "done");
  revalidateTasks();
}

export async function deleteTaskAction(formData: FormData) {
  const taskId = Number(formData.get("taskId"));
  if (!Number.isInteger(taskId)) {
    return;
  }
  await deleteTask(taskId);
  revalidateTasks();
}

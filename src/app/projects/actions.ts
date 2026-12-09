"use server";

import { revalidatePath } from "next/cache";
import { createProject, deleteProject } from "@/server/services/projectService";

export async function createProjectAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    return;
  }
  await createProject(name);
  revalidatePath("/projects");
  revalidatePath("/");
}

export async function deleteProjectAction(formData: FormData) {
  const projectId = Number(formData.get("projectId"));
  if (!Number.isInteger(projectId)) {
    return;
  }
  // Throws when the project still has tasks: move or delete them first.
  await deleteProject(projectId);
  revalidatePath("/projects");
  revalidatePath("/");
}

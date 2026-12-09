import { execSync } from "node:child_process";
import { unlinkSync, existsSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { createTask as createTaskType } from "./taskService";

// Service tests run against a separate test database, never the dev one.
const TEST_DATABASE_URL = "file:./test.db";
const TEST_DB_PATH = join(process.cwd(), "prisma", "test.db");

let createTask: typeof createTaskType;
let prisma: (typeof import("@/lib/db"))["prisma"];

beforeAll(async () => {
  process.env.DATABASE_URL = TEST_DATABASE_URL;
  execSync("npx prisma db push --skip-generate", {
    env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
    stdio: "ignore",
  });
  ({ createTask } = await import("./taskService"));
  ({ prisma } = await import("@/lib/db"));
  const project = await prisma.project.create({ data: { name: "Test project" } });
  (globalThis as { __testProjectId?: number }).__testProjectId = project.id;
});

afterAll(async () => {
  await prisma.$disconnect();
  if (existsSync(TEST_DB_PATH)) {
    unlinkSync(TEST_DB_PATH);
  }
});

function projectId(): number {
  return (globalThis as { __testProjectId: number }).__testProjectId;
}

describe("createTask", () => {
  it("reuses an existing tag instead of failing on the unique constraint", async () => {
    await createTask({ title: "Task A", projectId: projectId(), tags: ["urgent"] });
    await createTask({ title: "Task B", projectId: projectId(), tags: ["  Urgent "] });

    const urgentTags = await prisma.tag.findMany({ where: { name: "urgent" } });
    expect(urgentTags).toHaveLength(1);

    const taskB = await prisma.task.findFirst({ where: { title: "Task B" }, include: { tags: true } });
    expect(taskB?.tags.map((tag) => tag.name)).toEqual(["urgent"]);
  });

  it("applies defaults for status and priority", async () => {
    const task = await createTask({ title: "Plain task", projectId: projectId() });
    expect(task.status).toBe("todo");
    expect(task.priority).toBe("medium");
  });
});

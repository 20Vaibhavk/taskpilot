import { describe, expect, it } from "vitest";
import { filterTasks, type TaskFilter } from "./filters";
import type { TaskLike } from "./tasks";

let nextId = 1;

// A tiny factory that fills in default fields, so each test only states
// what matters for the rule it checks.
function makeTask(overrides: Partial<TaskLike> = {}): TaskLike & { id: number } {
  return {
    id: nextId++,
    title: `Task ${nextId}`,
    description: null,
    status: "todo",
    priority: "medium",
    dueDate: null,
    tags: [],
    ...overrides,
  };
}

// Fixed "now" keeps the overdue tests deterministic.
const NOW = new Date(Date.UTC(2026, 2, 10)); // March 10, 2026

function run(tasks: TaskLike[], filter: TaskFilter = {}) {
  return filterTasks(tasks, filter, NOW);
}

describe("filterTasks", () => {
  it("returns everything when the filter is empty", () => {
    const tasks = [makeTask(), makeTask(), makeTask()];
    expect(run(tasks)).toHaveLength(3);
  });

  it("treats a blank search query as no search at all", () => {
    const tasks = [makeTask({ title: "Anything" }), makeTask({ title: "Something" })];
    expect(run(tasks, { search: "   " })).toHaveLength(2);
  });

  it("search is case insensitive over title and description", () => {
    const inTitle = makeTask({ title: "Fixed login page" });
    const inDescription = makeTask({ title: "Triage report", description: "Login bug on Safari" });
    const other = makeTask({ title: "Update the footer" });
    const result = run([inTitle, inDescription, other], { search: "LOGIN" });
    expect(result).toContain(inTitle);
    expect(result).toContain(inDescription);
    expect(result).not.toContain(other);
  });

  it("returns nothing when the search matches no task", () => {
    const tasks = [makeTask({ title: "Write docs" }), makeTask({ title: "Fix tests" })];
    expect(run(tasks, { search: "deploy" })).toHaveLength(0);
  });

  it("filters by status", () => {
    const open = makeTask({ status: "todo" });
    const done = makeTask({ status: "done" });
    expect(run([open, done], { status: "done" })).toEqual([done]);
  });

  it("filters by priority", () => {
    const high = makeTask({ priority: "high" });
    const low = makeTask({ priority: "low" });
    expect(run([high, low], { priority: "high" })).toEqual([high]);
  });

  it("filters by tag", () => {
    const tagged = makeTask({ tags: [{ name: "urgent" }] });
    const untagged = makeTask({ tags: [{ name: "design" }] });
    expect(run([tagged, untagged], { tag: "urgent" })).toEqual([tagged]);
  });

  it("overdue means due before now and not done", () => {
    const overdue = makeTask({ dueDate: new Date(Date.UTC(2026, 2, 1)) });
    const overdueDone = makeTask({ dueDate: new Date(Date.UTC(2026, 2, 1)), status: "done" });
    const future = makeTask({ dueDate: new Date(Date.UTC(2026, 2, 20)) });
    expect(run([overdue, overdueDone, future], { overdue: true })).toEqual([overdue]);
  });

  it("overdue excludes done tasks", () => {
    // Two tasks due on March 1; one of them is done. With now fixed at
    // March 10, exactly one is overdue.
    const openTask = makeTask({ dueDate: new Date(Date.UTC(2026, 2, 1)) });
    const doneTask = makeTask({ dueDate: new Date(Date.UTC(2026, 2, 1)), status: "done" });
    const result = run([openTask, doneTask], { overdue: true });
    expect(result).toHaveLength(1);
    expect(result[0]).toBe(openTask);
  });

  it("a task due today is not overdue", () => {
    const dueToday = makeTask({ dueDate: new Date(Date.UTC(2026, 2, 10)) });
    expect(run([dueToday], { overdue: true })).toHaveLength(0);
  });

  it("a task with no due date is never overdue", () => {
    const noDueDate = makeTask({ dueDate: null });
    expect(run([noDueDate], { overdue: true })).toHaveLength(0);
  });

  it("combined filters all apply together", () => {
    const match = makeTask({
      title: "Fix login redirect",
      status: "in_progress",
      tags: [{ name: "bug" }],
    });
    const wrongStatus = makeTask({ title: "Fix login styling", status: "todo", tags: [{ name: "bug" }] });
    const wrongTag = makeTask({ title: "Fix login copy", status: "in_progress", tags: [{ name: "design" }] });
    const result = run([match, wrongStatus, wrongTag], {
      search: "login",
      status: "in_progress",
      tag: "bug",
    });
    expect(result).toEqual([match]);
  });
});

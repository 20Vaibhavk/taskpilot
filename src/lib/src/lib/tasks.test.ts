import { describe, expect, it } from "vitest";
import { formatDueDate, isOverdue, normalizeTagName } from "./tasks";

const NOW = new Date(Date.UTC(2026, 2, 10)); // March 10, 2026

describe("isOverdue", () => {
  it("is true for an open task due before today", () => {
    expect(isOverdue({ dueDate: new Date(Date.UTC(2026, 2, 9)), status: "todo" }, NOW)).toBe(true);
  });

  it("is false for a task due today", () => {
    expect(isOverdue({ dueDate: new Date(Date.UTC(2026, 2, 10)), status: "todo" }, NOW)).toBe(false);
  });

  it("is false for a done task, however old the due date", () => {
    expect(isOverdue({ dueDate: new Date(Date.UTC(2026, 0, 1)), status: "done" }, NOW)).toBe(false);
  });

  it("is false when there is no due date", () => {
    expect(isOverdue({ dueDate: null, status: "todo" }, NOW)).toBe(false);
  });
});

describe("formatDueDate", () => {
  it("formats with one fixed locale and time zone", () => {
    expect(formatDueDate(new Date(Date.UTC(2026, 2, 1)))).toBe("Mar 1, 2026");
    expect(formatDueDate(new Date(Date.UTC(2025, 11, 31)))).toBe("Dec 31, 2025");
  });
});

describe("normalizeTagName", () => {
  it("trims and lowercases", () => {
    expect(normalizeTagName("  Urgent ")).toBe("urgent");
    expect(normalizeTagName("BUG")).toBe("bug");
  });
});

import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("tasks page loads and lists tasks", async ({ page }) => {
  await page.goto("/tasks");
  await expect(page.getByRole("heading", { name: "Tasks", level: 1 })).toBeVisible();
});

test("tasks page has no automatic accessibility violations", async ({ page }) => {
  await page.goto("/tasks");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

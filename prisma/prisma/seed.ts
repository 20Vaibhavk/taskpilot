import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Fixed dates keep the seed predictable: screenshots, tests, and the
// dashboard's overdue count should not change from one day to the next.
// "Now" for the seed data is March 10, 2026, so tasks due before that
// date (and not done) show up as overdue.
function day(month: number, date: number): Date {
  return new Date(Date.UTC(2026, month - 1, date));
}

const SEED = {
  projects: ["Website Redesign", "Mobile App", "Marketing Launch"],
  tags: ["urgent", "bug", "design", "frontend", "backend", "research"],
  // [projectIndex, title, description, status, priority, dueDate|null, tagIndexes]
  tasks: [
    [0, "Sketch new homepage wireframes", "Low-fi wireframes for the landing page hero and pricing sections.", "done", "medium", day(2, 20), [2]],
    [0, "Audit current site performance", "Run Lighthouse on the five most visited pages and record the scores.", "done", "low", day(2, 25), [5]],
    [0, "Fix broken navigation on mobile", "The hamburger menu does not open on screens under 400px.", "in_progress", "high", day(3, 5), [1, 3]],
    [0, "Rebuild the pricing table", "Match the new design mockup, including the yearly/monthly toggle.", "in_progress", "medium", day(3, 12), [3]],
    [0, "Choose a color palette", "Pick primary and accent colors that pass WCAG AA contrast.", "todo", "medium", day(3, 14), [2]],
    [0, "Write copy for the about page", null, "todo", "low", day(3, 21), []],
    [0, "Set up analytics events", "Track sign-up clicks and demo requests.", "todo", "medium", null, [4]],
    [0, "Migrate legacy blog posts", "Import the 40 existing posts into the new CMS.", "todo", "low", day(4, 2), [4]],

    [1, "Decide on offline sync strategy", "Compare local-first options and write a short decision note.", "done", "high", day(2, 18), [5]],
    [1, "Fix crash on rotation", "App loses state when the device rotates on the tasks screen.", "done", "high", day(2, 28), [1]],
    [1, "Design the task list screen", "Include swipe actions and the priority indicator.", "done", "medium", day(3, 1), [2]],
    [1, "Implement push notifications", "Reminders when a task is due soon.", "in_progress", "high", day(3, 8), [0, 4]],
    [1, "Add dark mode support", null, "in_progress", "medium", day(3, 15), [3]],
    [1, "Profile cold start time", "Measure on a mid-range Android device, target under 2 seconds.", "todo", "medium", day(3, 18), [5]],
    [1, "Build the settings screen", "Notifications, theme, and data export.", "todo", "low", day(3, 25), [3]],
    [1, "Write beta tester onboarding", "Short in-app walkthrough for the first run.", "todo", "low", null, []],

    [2, "Define launch goals and metrics", "Agree on sign-up targets with the team.", "done", "medium", day(2, 15), [5]],
    [2, "Draft the announcement post", "Blog post for launch day, roughly 800 words.", "in_progress", "high", day(3, 6), [0]],
    [2, "Book social media slots", "Schedule posts for launch week on all channels.", "in_progress", "medium", day(3, 11), []],
    [2, "Prepare the press kit", "Logos, screenshots, and a one-page fact sheet.", "todo", "medium", day(3, 16), [2]],
    [2, "Fix typo on the landing page", '"Recieve" in the hero subtitle.', "todo", "high", day(3, 9), [0, 1]],
    [2, "Set up the mailing list", "Welcome email plus a launch-day campaign.", "todo", "medium", day(3, 19), [4]],
    [2, "Collect customer quotes", "Ask three beta users for a short testimonial.", "todo", "low", day(3, 27), [5]],
    [2, "Plan the launch webinar", "Pick a date, an outline, and a demo flow.", "todo", "low", null, []],
  ] as const,
};

async function main() {
  // Clear in dependency order so the script is safe to run again and again.
  await prisma.task.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.project.deleteMany();

  const projects = await Promise.all(
    SEED.projects.map((name) => prisma.project.create({ data: { name } })),
  );
  const tags = await Promise.all(
    SEED.tags.map((name) => prisma.tag.create({ data: { name } })),
  );

  for (const [projectIndex, title, description, status, priority, dueDate, tagIndexes] of SEED.tasks) {
    await prisma.task.create({
      data: {
        title,
        description,
        status,
        priority,
        dueDate,
        projectId: projects[projectIndex].id,
        tags: { connect: tagIndexes.map((i) => ({ id: tags[i].id })) },
      },
    });
  }

  console.log(`Seeded ${projects.length} projects, ${tags.length} tags, and ${SEED.tasks.length} tasks.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

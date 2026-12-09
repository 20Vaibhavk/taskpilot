import Link from "next/link";
import { getDashboardSummary } from "@/server/services/dashboardService";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const summary = await getDashboardSummary();

  const cards = [
    { label: "Total tasks", value: summary.totalTasks },
    { label: "To do", value: summary.byStatus.todo ?? 0 },
    { label: "In progress", value: summary.byStatus.in_progress ?? 0 },
    { label: "Done", value: summary.byStatus.done ?? 0 },
    { label: "Projects", value: summary.projectCount },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-1 text-3xl font-semibold">{card.value}</p>
          </div>
        ))}
        <Link
          href="/tasks?overdue=true"
          className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-colors hover:border-red-300"
        >
          <p className="text-sm text-gray-500">Overdue</p>
          <p className={`mt-1 text-3xl font-semibold ${summary.overdue > 0 ? "text-red-600" : ""}`}>
            {summary.overdue}
          </p>
        </Link>
      </div>
    </div>
  );
}

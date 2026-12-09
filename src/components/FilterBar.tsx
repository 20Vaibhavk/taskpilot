"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { TASK_PRIORITIES, TASK_STATUSES, STATUS_LABELS } from "@/lib/tasks";

interface FilterBarProps {
  initial: {
    search: string;
    status: string;
    priority: string;
    overdue: boolean;
  };
}

// The only client component on the tasks page: it reacts to typing and
// select changes, and keeps the filters in the URL (like ?status=done)
// so a filtered view can be bookmarked or shared.
export function FilterBar({ initial }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(initial.search);

  function apply(next: { status?: string; priority?: string; overdue?: boolean; search?: string }) {
    const params = new URLSearchParams();
    const query = (next.search ?? search).trim();
    const status = next.status ?? initial.status;
    const priority = next.priority ?? initial.priority;
    const overdue = next.overdue ?? initial.overdue;

    if (query) params.set("search", query);
    if (status) params.set("status", status);
    if (priority) params.set("priority", priority);
    if (overdue) params.set("overdue", "true");

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname);
  }

  return (
    <form
      className="sticky top-0 z-10 flex flex-wrap items-end gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        apply({ search });
      }}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="filter-search" className="text-xs font-medium text-gray-600">
          Search
        </label>
        <input
          id="filter-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Title or description"
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-status" className="text-xs font-medium text-gray-600">
          Status
        </label>
        <select
          id="filter-status"
          defaultValue={initial.status}
          onChange={(event) => apply({ status: event.target.value })}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
        >
          <option value="">All statuses</option>
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-priority" className="text-xs font-medium text-gray-600">
          Priority
        </label>
        <select
          id="filter-priority"
          defaultValue={initial.priority}
          onChange={(event) => apply({ priority: event.target.value })}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
        >
          <option value="">All priorities</option>
          {TASK_PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority[0].toUpperCase() + priority.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2 pb-1.5">
        <input
          id="filter-overdue"
          type="checkbox"
          defaultChecked={initial.overdue}
          onChange={(event) => apply({ overdue: event.target.checked })}
          className="h-4 w-4 rounded border-gray-300"
        />
        <label htmlFor="filter-overdue" className="text-sm text-gray-700">
          Overdue only
        </label>
      </div>

      <button type="submit" className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700">
        Apply
      </button>
    </form>
  );
}

"use client";

type TaskFilter = "all" | "todo" | "in-progress" | "done";

type TaskFiltersProps = {
  filter: TaskFilter;
  setFilter: (value: TaskFilter) => void;
  darkMode: boolean;
};

export default function TaskFilters({
  filter,
  setFilter,
  darkMode,
}: TaskFiltersProps) {
  const filters: [TaskFilter, string][] = [
    ["all", "All"],
    ["todo", "Todo"],
    ["in-progress", "In Progress"],
    ["done", "Done"],
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-3">
      {filters.map(([value, label]) => (
        <button
          key={value}
          onClick={() => setFilter(value)}
          className={`rounded-lg px-4 py-2 font-medium transition ${
            filter === value
              ? "bg-black text-white"
              : darkMode
                ? "bg-gray-800 text-gray-200 hover:bg-gray-700"
                : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
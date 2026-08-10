"use client";

type Task = {
  _id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  dueDate?: string;
};

type TaskCardProps = {
  task: Task;
  darkMode: boolean;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export default function TaskCard({
  task,
  darkMode,
  onEdit,
  onDelete,
}: TaskCardProps) {
  return (
    <div
      className={`rounded-xl p-5 shadow-sm transition ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold break-words">
            {task.title}
          </h2>

          {task.description && (
            <p
              className={`mt-2 break-words ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {task.description}
            </p>
          )}

          {task.dueDate && (
            <p
              className={`mt-3 text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Due: {task.dueDate}
            </p>
          )}
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${
            task.status === "done"
              ? "bg-green-100 text-green-700"
              : task.status === "in-progress"
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100 text-gray-700"
          }`}
        >
          {task.status === "in-progress"
            ? "In Progress"
            : task.status === "todo"
              ? "Todo"
              : "Done"}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span
          className={`text-sm font-medium ${
            task.priority === "high"
              ? "text-red-600"
              : task.priority === "medium"
                ? "text-yellow-600"
                : "text-green-600"
          }`}
        >
          Priority: {task.priority}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium transition ${
              darkMode
                ? "border-gray-600 hover:bg-gray-700"
                : "border-gray-300 hover:bg-gray-100"
            }`}
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
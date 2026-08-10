"use client";

type TaskStatus = "todo" | "in-progress" | "done";
type TaskPriority = "low" | "medium" | "high";

type TaskFormProps = {
  darkMode: boolean;
  editingTaskId: string | null;

  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;

  setTitle: (value: string) => void;
  setDescription: (value: string) => void;
  setStatus: (value: TaskStatus) => void;
  setPriority: (value: TaskPriority) => void;
  setDueDate: (value: string) => void;

  onSubmit: () => void;
  onCancel: () => void;
};

export default function TaskForm({
  darkMode,
  editingTaskId,

  title,
  description,
  status,
  priority,
  dueDate,

  setTitle,
  setDescription,
  setStatus,
  setPriority,
  setDueDate,

  onSubmit,
  onCancel,
}: TaskFormProps) {
  return (
    <div
      className={`mb-8 rounded-xl p-6 shadow-sm ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <h2 className="mb-5 text-xl font-semibold">
        {editingTaskId ? "Edit Task" : "Create New Task"}
      </h2>

      <div className="space-y-4">

        {/* Title */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            className={`w-full rounded-lg border p-3 outline-none ${
              darkMode
                ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-white"
                : "bg-white text-gray-900 focus:border-black"
            }`}
          />
        </div>

        {/* Description */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            rows={4}
            className={`w-full rounded-lg border p-3 outline-none ${
              darkMode
                ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-white"
                : "bg-white text-gray-900 focus:border-black"
            }`}
          />
        </div>

        {/* Status + Priority */}
        <div className="grid gap-4 md:grid-cols-2">

          {/* Status */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as TaskStatus)
              }
              className={`w-full rounded-lg border p-3 outline-none ${
                darkMode
                  ? "border-gray-600 bg-gray-700 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          {/* Priority */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Priority
            </label>

            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as TaskPriority)
              }
              className={`w-full rounded-lg border p-3 outline-none ${
                darkMode
                  ? "border-gray-600 bg-gray-700 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Due Date
          </label>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={`rounded-lg border p-3 outline-none ${
              darkMode
                ? "border-gray-600 bg-gray-700 text-white"
                : "bg-white text-gray-900"
            }`}
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">

          <button
            onClick={onSubmit}
            className="rounded-lg bg-black px-5 py-2.5 font-medium text-white transition hover:bg-gray-800"
          >
            {editingTaskId ? "Update Task" : "Create Task"}
          </button>

          <button
            onClick={onCancel}
            className={`rounded-lg border px-5 py-2.5 transition ${
              darkMode
                ? "border-gray-600 hover:bg-gray-700"
                : "hover:bg-gray-100"
            }`}
          >
            Cancel
          </button>

        </div>
      </div>
    </div>
  );
}
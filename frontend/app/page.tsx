"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getTasks,
  createTask as createTaskApi,
  deleteTask as deleteTaskApi,
  updateTask as updateTaskApi,
} from "../lib/api";

type Task = {
  _id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  dueDate?: string;
};

export default function Home() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] =
    useState<Task["status"]>("todo");
  const [priority, setPriority] =
    useState<Task["priority"]>("medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    const guest = localStorage.getItem("guest");

    if (guest !== "true") {
      router.replace("/login");
      return;
    }

    async function loadTasks() {
      try {
        setError("");

        const data = await getTasks();

        setTasks(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("GET TASKS ERROR:", error);
        setError("Unable to connect to backend.");
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, [router]);

  async function handleCreateTask() {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    try {
      setError("");

      const taskData = {
        title: title.trim(),
        description: description.trim(),
        status: status,
        priority: priority,
        ...(dueDate ? { dueDate: dueDate } : {}),
      };

      console.log("Creating task:", taskData);

      const newTask = await createTaskApi(taskData);

      console.log("Task created:", newTask);

      setTasks((currentTasks) => [
        newTask,
        ...currentTasks,
      ]);

      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("medium");
      setDueDate("");
      setShowForm(false);
    } catch (error) {
      console.error("CREATE TASK ERROR:", error);
      setError("Unable to create task.");
    }
  }

  async function handleDeleteTask(id: string) {
    try {
      setError("");

      await deleteTaskApi(id);

      setTasks((currentTasks) =>
        currentTasks.filter(
          (task) => task._id !== id
        )
      );
    } catch (error) {
      console.error("DELETE TASK ERROR:", error);
      setError("Unable to delete task.");
    }
  }

  async function handleUpdateStatus(
    id: string,
    newStatus: Task["status"]
  ) {
    try {
      setError("");

      const updatedTask = await updateTaskApi(id, {
        status: newStatus,
      });

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task._id === id ? updatedTask : task
        )
      );
    } catch (error) {
      console.error("UPDATE TASK ERROR:", error);
      setError("Unable to update task.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("guest");
    document.cookie =
      "guest=; path=/; max-age=0";

    router.push("/login");
  }

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter(
          (task) => task.status === filter
        );

  return (
    <main
      className={
        darkMode
          ? "min-h-screen bg-gray-900 text-white"
          : "min-h-screen bg-gray-100 text-gray-900"
      }
    >
      <div className="mx-auto max-w-5xl px-5 py-10">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1
              className={
                darkMode
                  ? "text-3xl font-bold text-white"
                  : "text-3xl font-bold text-gray-900"
              }
            >
              AbleSpace Task Management
            </h1>

            <p
              className={
                darkMode
                  ? "mt-2 text-gray-300"
                  : "mt-2 text-gray-600"
              }
            >
              Manage your tasks easily
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() =>
                setDarkMode((value) => !value)
              }
              className="rounded-lg border bg-white px-5 py-3 text-gray-900 hover:bg-gray-100"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border bg-white px-5 py-3 text-gray-900 hover:bg-gray-100"
            >
              Logout
            </button>

            <button
              type="button"
              onClick={() => {
                setError("");
                setShowForm(true);
              }}
              className="rounded-lg bg-black px-5 py-3 font-medium text-white hover:bg-gray-800"
            >
              + Create Task
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center justify-between rounded-lg bg-red-100 p-4 text-red-700">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* Create Form */}
        {showForm && (
          <div
            className={
              darkMode
                ? "mb-8 rounded-xl bg-gray-800 p-6 shadow-sm"
                : "mb-8 rounded-xl bg-white p-6 shadow-sm"
            }
          >
            <h2 className="mb-5 text-xl font-semibold">
              Create New Task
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
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="Enter task title"
                  className="w-full rounded-lg border p-3 text-black"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Enter task description"
                  rows={4}
                  className="w-full rounded-lg border p-3 text-black"
                />
              </div>

              {/* Status + Priority */}
              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Status
                  </label>

                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(
                        e.target.value as Task["status"]
                      )
                    }
                    className="w-full rounded-lg border p-3 text-black"
                  >
                    <option value="todo">
                      Todo
                    </option>

                    <option value="in-progress">
                      In Progress
                    </option>

                    <option value="done">
                      Done
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Priority
                  </label>

                  <select
                    value={priority}
                    onChange={(e) =>
                      setPriority(
                        e.target.value as Task["priority"]
                      )
                    }
                    className="w-full rounded-lg border p-3 text-black"
                  >
                    <option value="low">
                      Low
                    </option>

                    <option value="medium">
                      Medium
                    </option>

                    <option value="high">
                      High
                    </option>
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
                  onChange={(e) =>
                    setDueDate(e.target.value)
                  }
                  className="rounded-lg border p-3 text-black"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={handleCreateTask}
                  className="rounded-lg bg-black px-5 py-2.5 text-white hover:bg-gray-800"
                >
                  Create Task
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                  className="rounded-lg border px-5 py-2.5"
                >
                  Cancel
                </button>

              </div>

            </div>
          </div>
        )}

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">

          {[
            ["all", "All"],
            ["todo", "Todo"],
            ["in-progress", "In Progress"],
            ["done", "Done"],
          ].map(([value, label]) => (
            <button
              type="button"
              key={value}
              onClick={() => setFilter(value)}
              className={`rounded-lg px-4 py-2 ${
                filter === value
                  ? "bg-black text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {label}
            </button>
          ))}

        </div>

        {/* Tasks */}
        {loading ? (
          <div
            className={
              darkMode
                ? "rounded-xl bg-gray-800 p-10 text-center"
                : "rounded-xl bg-white p-10 text-center"
            }
          >
            Loading tasks...
          </div>
        ) : filteredTasks.length === 0 ? (
          <div
            className={
              darkMode
                ? "rounded-xl bg-gray-800 p-10 text-center"
                : "rounded-xl bg-white p-10 text-center"
            }
          >
            <h2 className="text-xl font-semibold">
              No tasks found
            </h2>

            <p className="mt-2 text-gray-500">
              Create your first task to get started.
            </p>

            <button
              type="button"
              onClick={() => {
                setError("");
                setShowForm(true);
              }}
              className="mt-6 rounded-lg bg-black px-5 py-3 text-white"
            >
              + Create Task
            </button>
          </div>
        ) : (
          <div className="space-y-4">

            {filteredTasks.map((task) => (
              <div
                key={task._id}
                className={
                  darkMode
                    ? "rounded-xl bg-gray-800 p-5 shadow-sm"
                    : "rounded-xl bg-white p-5 shadow-sm"
                }
              >

                <div className="flex items-start justify-between gap-4">

                  <div>
                    <h2 className="text-xl font-semibold">
                      {task.title}
                    </h2>

                    <p className="mt-2 text-gray-500">
                      {task.description}
                    </p>

                    {task.dueDate && (
                      <p className="mt-2 text-sm text-gray-500">
                        Due: {task.dueDate}
                      </p>
                    )}
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {task.status}
                  </span>

                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                  <span className="text-sm">
                    Priority: {task.priority}
                  </span>

                  <div className="flex gap-2">

                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleUpdateStatus(
                          task._id,
                          e.target.value as Task["status"]
                        )
                      }
                      className="rounded-md border px-3 py-1 text-sm text-black"
                    >
                      <option value="todo">
                        Todo
                      </option>

                      <option value="in-progress">
                        In Progress
                      </option>

                      <option value="done">
                        Done
                      </option>
                    </select>

                    <button
                      type="button"
                      onClick={() =>
                        handleDeleteTask(task._id)
                      }
                      className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          {tasks.length} task{tasks.length !== 1 ? "s" : ""} total
        </div>

      </div>
    </main>
  );
}
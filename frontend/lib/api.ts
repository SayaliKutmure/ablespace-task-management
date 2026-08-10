const API_URL = "http://localhost:5000";

export async function getTasks() {
  const response = await fetch(`${API_URL}/tasks`);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to fetch tasks");
  }

  return response.json();
}

export async function createTask(task: {
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate?: string;
}) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to create task");
  }

  return response.json();
}

export async function updateTask(
  id: string,
  task: {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate?: string;
  }
) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to update task");
  }

  return response.json();
}

export async function deleteTask(id: string) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to delete task");
  }

  return response.json();
}
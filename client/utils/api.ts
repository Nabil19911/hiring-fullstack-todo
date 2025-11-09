import { ITodo } from "@/types/todo";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchTodos(): Promise<ITodo[]> {
  const res = await fetch(`${API_URL}/todos`);
  return res.json();
}

export async function createTodo(title: string, description: string): Promise<ITodo> {
  const res = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return res.json();
}

export async function updateTodo(id: string, updates: Partial<Pick<ITodo, "title" | "description">>): Promise<ITodo> {
  const res = await fetch(`${API_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return res.json();
}

export async function toggleDone(id: string): Promise<ITodo> {
  const res = await fetch(`${API_URL}/todos/${id}/done`, { method: "PATCH" });
  return res.json();
}

export async function deleteTodo(id: string): Promise<void> {
  await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" });
}
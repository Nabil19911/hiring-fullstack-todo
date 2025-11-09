"use client";

import { useState, useEffect } from "react";
import { ITodo, todoFormFields } from "@/types/todo";
import { createTodo, deleteTodo, fetchTodos, toggleDone, updateTodo } from "@/utils/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function useTodos() {
    const [todos, setTodos] = useState<ITodo[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isMutating, setIsMutating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadTodos = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchTodos();
            setTodos(data);
        } catch {
            setError("Failed to fetch todos");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadTodos();
    }, []);

    const handleAdd = async ({ title, description }: todoFormFields) => {
        setIsMutating(true);
        setError(null);
        try {
            const newTodo = await createTodo(title, description);
            setTodos(prev => [newTodo, ...prev]);
            toast.success("Todo item created successfully!");
        } catch {
            setError("Failed to create todo");
        } finally {
            setIsMutating(false);
        }
    };

    const handleUpdate = async ({ id, title, description }: { id: string; title: string; description: string }) => {
        setIsMutating(true);
        setError(null);
        try {
            const updated = await updateTodo(id, { title, description });
            setTodos(prev => prev.map(t => (t._id === id ? updated : t)));
            toast.success(`Todo "${updated.title}" updated successfully!`);
        } catch {
            setError("Failed to update todo");
        } finally {
            setIsMutating(false);
        }
    };

    const handleDelete = async (id: string) => {
        setIsMutating(true);
        setError(null);
        try {
            await deleteTodo(id);
            setTodos(prev => prev.filter(t => t._id !== id));
            toast.success("Todo item deleted successfully!");
        } catch {
            setError("Failed to delete todo");
        } finally {
            setIsMutating(false);
        }
    };

    const handleToggle = async (id: string) => {
        setIsMutating(true);
        setError(null);
        try {
            const updated = await toggleDone(id);
            setTodos(prev => prev.map(t => (t._id === id ? updated : t)));
             toast.success(`Todo item ${updated.done ? "Marked" : "Unmarked"} successfully!`);
        } catch {
            setError("Failed to update todo status");
        } finally {
            setIsMutating(false);
        }
    };

    return {
        todos,
        isLoading,
        isMutating,
        error,
        handleAdd,
        handleUpdate,
        handleDelete,
        handleToggle,
        reload: loadTodos,
    };
}

"use client";

import { useMemo, useState } from "react";
import { FilterType, ITodo } from "@/types/todo";
import TodoInput from "./TodoInput/TodoInput";
import TodoFilter from "./TodoFilter/TodoFilter";
import TodoItem from "./TodoItem/TodoItem";
import { useTodos } from "@/hooks/useTodos";
import TodoSkeleton from "../TodoSkeleton/TodoSkeleton";
import Banner from "../Banner/Banner";

export default function TodoPage() {
    const { todos, isLoading, isMutating, error, handleAdd, handleToggle, handleUpdate, handleDelete } = useTodos();
    const [filter, setFilter] = useState<FilterType>(FilterType.ALL);

    const filteredTodos = useMemo(() => {
        switch (filter) {
            case FilterType.ACTIVE:
                return todos.filter((t) => !t.done);
            case FilterType.COMPLETED:
                return todos.filter((t) => t.done);
            default:
                return todos;
        }
    }, [todos, filter]);

    return (
        <main className="min-h-screen bg-gray-50 flex justify-center p-6">
            <div className="w-full max-w-2xl">
                <header className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-semibold">My Tasks</h1>
                </header>

                {error && (
                    <Banner type="error" message={error} />
                )}

                <TodoInput onAdd={handleAdd} isLoading={isLoading} isMutating={isMutating} />

                <section className="bg-white shadow-sm rounded-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-800">To-Do List</h2>
                        <TodoFilter activeFilter={filter} onChange={setFilter} />
                    </div>

                    <ul className="space-y-3">
                        {isLoading ? (
                            <TodoSkeleton count={3} />
                        ) : (
                            filteredTodos.map((todo: ITodo) => (
                                <TodoItem
                                    key={todo._id}
                                    todo={todo}
                                    isMutating={isMutating}
                                    onToggle={() => handleToggle(todo._id)}
                                    onUpdate={(title, description) =>
                                        handleUpdate({ id: todo._id, title, description })
                                    }
                                    onDelete={() => handleDelete(todo._id)}
                                />
                            ))
                        )}
                        {!isLoading && filteredTodos.length === 0 && (
                            <p className="text-gray-500 text-center py-3">No tasks to show.</p>
                        )}
                    </ul>
                </section>
            </div>
        </main>
    );
}

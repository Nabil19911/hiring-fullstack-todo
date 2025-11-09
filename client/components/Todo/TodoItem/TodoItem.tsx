"use client";

import Modal from "@/components/Modal/Modal";
import { ITodo, todoFormFields } from "@/types/todo";
import { todoSchema } from "@/validation/todoSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Edit2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import TodoForm from "../TodoForm/TodoForm";
import { cn } from "@/utils/cn";

interface ITodoItemProps {
    todo: ITodo;
    isMutating: boolean;
    onToggle: () => void;
    onDelete: () => void;
    onUpdate: (title: string, description: string) => void;
}

export default function TodoItem({
    todo,
    isMutating,
    onToggle,
    onDelete,
    onUpdate,
}: ITodoItemProps) {
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<todoFormFields>({
        resolver: yupResolver(todoSchema),
        defaultValues: {
            title: todo.title,
            description: todo.description,
        },
    });

    const handleSave = (data: todoFormFields) => {
        onUpdate(data.title, data.description);
        setEditModalOpen(false);
    };

    const handleDelete = () => {
        onDelete();
        setDeleteModalOpen(false);
    };

    return (
        <li className="flex flex-col border-b border-gray-100 p-2 space-y-1">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                    {!isEditModalOpen && (
                        <input
                            type="checkbox"
                            checked={todo.done}
                            onChange={onToggle}
                            className="w-5 h-5 accent-blue-600"
                            disabled={isMutating || isEditModalOpen}
                        />
                    )}
                    <div className="flex flex-col">
                        <span className={cn("font-semibold", todo.done && "line-through text-gray-400")}>
                            {todo.title}
                        </span>
                        <span className={cn(
                            "text-sm",
                            todo.done ? "line-through text-gray-400" : "text-gray-600"
                        )}>
                            {todo.description}
                        </span>
                    </div>
                </div>

                {!isEditModalOpen && (
                    <button
                        onClick={() => setDeleteModalOpen(true)}
                        className="text-gray-400 hover:text-red-500"
                        disabled={isMutating}
                    >
                        <Trash2 size={16} />
                    </button>
                )}

                <button
                    onClick={() => setEditModalOpen(true)}
                    className="text-blue-600 hover:text-blue-800 ml-2 pointer"
                    disabled={isMutating}
                >
                    <Edit2 size={14} />
                </button>
            </div>

            <Modal
                isOpen={isEditModalOpen}
                title="Edit Todo"
                buttons={[
                    {
                        label: "Save",
                        onClick: handleSubmit(handleSave),
                        variant: "primary",
                    },
                    { label: "Cancel", onClick: () => setEditModalOpen(false), variant: "secondary" },
                ]}
            >
                <TodoForm register={register} errors={errors} />
            </Modal>

            <Modal
                isOpen={isDeleteModalOpen}
                title="Confirm Delete"
                buttons={[
                    { label: "Delete", onClick: handleDelete, variant: "danger" },
                    { label: "Cancel", onClick: () => setDeleteModalOpen(false), variant: "secondary" },
                ]}
            >
                <p>Are you sure you want to delete this todo?</p>
            </Modal>
        </li>
    );
}

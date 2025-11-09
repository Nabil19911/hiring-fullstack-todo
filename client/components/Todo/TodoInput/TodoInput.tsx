"use client";

import { cn } from "@/utils/cn";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { todoSchema } from "@/validation/todoSchema";
import { todoFormFields } from "@/types/todo";
import TodoForm from "../TodoForm/TodoForm";

interface ITodoInputProps {
    isLoading: boolean;
    isMutating: boolean;
    onAdd: ({ title, description }: todoFormFields) => void;
}

export default function TodoInput({ isLoading, isMutating, onAdd }: ITodoInputProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<todoFormFields>({
        resolver: yupResolver(todoSchema),
        defaultValues: { title: "", description: "" },
    });

    const loading = isLoading || isMutating;

    const onSubmit = (data: todoFormFields) => {
        onAdd({ title: data.title, description: data.description });
        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col mb-6 space-y-3"
        >
            <TodoForm register={register} errors={errors} disabled={loading} />
            <button
                type="submit"
                disabled={loading}
                className={cn(
                    "flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm transition-all",
                    loading && "opacity-70 cursor-not-allowed"
                )}
            >
                {loading ? <Loader2 className="animate-spin h-4 w-4 text-white" /> : "+ Add Task"}
            </button>
        </form>
    );
}

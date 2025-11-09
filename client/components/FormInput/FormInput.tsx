"use client";

import { FieldValues, UseFormRegister, FieldErrors, Path } from "react-hook-form";

interface IFormInputProps<T extends FieldValues> {
    id: Path<T>;
    label: string;
    placeholder?: string;
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
    disabled?: boolean;
    type?: string;
}

export default function FormInput<T extends FieldValues>({
    id,
    label,
    placeholder,
    register,
    errors,
    disabled = false,
    type = "text",
}: IFormInputProps<T>) {
    return (
        <div className="flex flex-col space-y-1">
            <label htmlFor={String(id)} className="text-sm font-medium text-gray-700">
                {label}
            </label>
            <input
                id={String(id)}
                type={type}
                placeholder={placeholder}
                {...register(id)}
                disabled={disabled}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 disabled:opacity-50"
            />
            {errors[id] && <p className="text-red-500 text-xs">{errors[id]?.message?.toString()}</p>}
        </div>
    );
}

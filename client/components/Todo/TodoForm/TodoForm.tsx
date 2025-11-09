"use client";

import FormInput from "@/components/FormInput/FormInput";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface ITodoFormValues {
    description: string;
    title: string;
}

interface ITodoForm {
    disabled?: boolean;
    errors: FieldErrors<ITodoFormValues>;
    register: UseFormRegister<ITodoFormValues>;
}

export default function TodoForm({
    disabled = false,
    errors,
    register,
}: ITodoForm) {
    return (
        <div className="space-y-2">
            <FormInput
                id="title"
                label="Title"
                placeholder="Enter title"
                register={register}
                errors={errors}
                disabled={disabled}
            />

            <FormInput
                id="description"
                label="Description"
                placeholder="Enter description"
                register={register}
                errors={errors}
                disabled={disabled}
            />
        </div>
    );
}

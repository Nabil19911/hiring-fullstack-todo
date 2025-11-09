"use client";

import { FilterType } from "@/types/todo";

interface ITodoFilterProps {
    activeFilter: FilterType;
    onChange: (filter: FilterType) => void;
}

const filters: FilterType[] = Object.values(FilterType);

export default function TodoFilter({ activeFilter, onChange }: ITodoFilterProps) {
    return (
        <div className="flex space-x-2 mb-4">
            {filters.map(f => (
                <button
                    key={f}
                    onClick={() => onChange(f)}
                    className={`px-3 py-1 rounded text-sm ${activeFilter === f ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    {f[0].toUpperCase() + f.slice(1)}
                </button>
            ))}
        </div>
    );
}

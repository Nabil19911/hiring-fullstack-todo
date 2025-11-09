"use client";

interface TodoSkeletonProps {
    count?: number;
}

export default function TodoSkeleton({ count = 5 }: TodoSkeletonProps) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <li
                    key={i}
                    className="flex items-center justify-between p-2 border-b border-gray-100 animate-pulse"
                >
                    <div className="flex items-center space-x-3 flex-1">
                        <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
                        <div className="flex-1 h-5 bg-gray-300 rounded"></div>
                    </div>
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                </li>
            ))}
        </>
    );
}

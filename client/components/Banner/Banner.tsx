"use client";

import { XCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface IBannerProps {
    type: "success" | "error" | "warning";
    message: string;
    dismissible?: boolean;
    autoHideDuration?: number;
}

export default function Banner({ type, message, dismissible = true, autoHideDuration }: IBannerProps) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (!autoHideDuration) return;

        const timer = setTimeout(() => setVisible(false), autoHideDuration);
        return () => clearTimeout(timer);
    }, [autoHideDuration]);

    if (!visible) return null;

    const styles = {
        success: "bg-green-100 border border-green-300 text-green-700",
        error: "bg-red-100 border border-red-300 text-red-700",
        warning: "bg-yellow-100 border border-yellow-300 text-yellow-700",
    };

    const iconStyles = {
        success: "text-green-700 hover:text-green-900",
        error: "text-red-700 hover:text-red-900",
        warning: "text-yellow-700 hover:text-yellow-900",
    };

    return (
        <div className={`flex items-center justify-between px-4 py-2 rounded mb-4 shadow-sm ${styles[type]}`}>
            <span>{message}</span>
            {dismissible && (
                <button onClick={() => setVisible(false)} className="ml-2">
                    <XCircle className={`w-5 h-5 ${iconStyles[type]}`} />
                </button>
            )}
        </div>
    );
}

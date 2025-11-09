"use client";

interface IModalButton {
    label: string;
    onClick: () => void;
    variant?: "primary" | "danger" | "secondary";
}

interface IModalProps {
    isOpen: boolean;
    title?: string;
    children: React.ReactNode;
    buttons?: IModalButton[];
}

const getButtonClass = (variant: IModalButton["variant"]) => {
    switch (variant) {
        case "danger":
            return "bg-red-600 hover:bg-red-700 text-white";
        case "secondary":
            return "bg-gray-200 hover:bg-gray-300 text-gray-800";
        default:
            return "bg-blue-600 hover:bg-blue-700 text-white";
    }
};

export default function Modal({ isOpen, title, children, buttons }: IModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
                {title && <h2 className="text-lg font-semibold mb-4">{title}</h2>}
                <div className="mb-4">{children}</div>

                <div className="flex justify-end space-x-2">
                    {buttons?.map((button, idx) => (
                        <button
                            key={idx}
                            onClick={button.onClick}
                            className={`px-3 py-1.5 rounded text-sm font-medium ${getButtonClass(button.variant)}`}
                        >
                            {button.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

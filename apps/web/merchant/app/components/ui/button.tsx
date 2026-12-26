'use client';

export default function Button({
    text,
    variant = 'primary',
    onClick,
    type = 'button',
    disabled = false
}: ButtonProps) {
    const baseStyles = 'w-full px-4 py-2 rounded-md font-medium transition-colors duration-200';

    const variants = {
        primary: 'bg-[#16A34A] text-white hover:bg-blue-700',
        secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]}
                ${disabled
                    ? "bg-gray-500 cursor-not-allowed opacity-50"
                    : variants[variant]
                }
                `}
        >
            {text}
        </button>
    );
}
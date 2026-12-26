
'use client';

import { useState } from 'react';

export default function Input({
    label,
    name,
    type = 'text',
    value,
    onChange,
    disabled = false
}: InputProps) {

    const [focused, setFocused] = useState(false);
    const isFloating = focused || value.length > 0;

    return (
        <div className="relative w-full">
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                disabled={disabled}
                className="h-[50px]
                    w-full
                    border
                    border-[#D0D0D0]
                    bg-[#222222]
                    px-3
                    text-sm
                    text-white
                    outline-none
                    transition-colors
                    focus:border-[var(--foreground)]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    rounded-[0.5rem]
                    "
            />

            <label
                htmlFor={name}
                className={`
                    pointer-events-none absolute left-3 z-10 bg-[#222222] px-1
                    text-[var(--foreground)]
                    transition-all duration-200
                    ${isFloating
                        ? '-top-2 text-xs'
                        : 'top-1/2 -translate-y-1/2 text-sm text-[var(--foreground)]'
                    }
                `}
            >
                {label}
            </label>
        </div>
    );
}

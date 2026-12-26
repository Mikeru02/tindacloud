'use client';

import React, { useState } from "react";
import Link from "next/link";
import Input from "./ui/input";
import Button from "./ui/button";

export default function Form({header, subHeader, fields}: FormProps) {
    
    const [formData, setFormData] = useState<Record<string, string>>({});

    const [checked, setChecked] = useState(false);

    const handleChange = (name: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(formData);
    };
    
    return (
        <form
        autoComplete="off"
            className="flex w-full max-w-[70dvw]
                flex-col items-center
                gap-4
                rounded-[22px]
                bg-[#222222]
                px-10 py-8
                shadow-[4px_5px_12px_rgba(255,255,255,0.16)]"
        >
            <img 
                src={"/mainLogo.svg"}
            />
            <h1 className="
                text-[clamp(1.25rem,5vw,2rem)] font-bold
                bg-linear-to-r
                from-[#0097B2]
                to-[#7ED957]
                bg-clip-text
                text-transparent
                "
            >{header}</h1>
            
            <p className={"text-center text-[1rem] text-[#B0B0B0]"}>{subHeader}</p>

            {/* Input Fields */}
            {fields.map((field) =>
                <Input 
                    key={field.name}
                    name={field.name}
                    label={field.label}
                    type={field.type}
                    value={formData[field.name] ?? ''}
                    onChange={(value) => handleChange(field.name, value)}
                    required={true}
                />
            )}

            {/* Terms and Conditions Checkbox */}
            <div className="">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                    required
                />
                <span className="
                    text-[var(--foreground)]
                ">
                    I agree to the {""}
                    <Link
                        href="/terms-and-conditions"
                        className="text-[#0097B2] underline hover:text-[#7ED957] transition-colors"
                    >
                        Terms and Conditions
                    </Link>
                </span>
            </div>

            <Button 
                text="Create my Account"
            />

            
        </form>
    );
}
'use client';

import React, { useState } from "react";
import Link from "next/link";
import Input from "./ui/input";
import Button from "./ui/button";

export default function Form({header, subHeader, submitButtonText, fields}: FormProps) {
    
    const [formData, setFormData] = useState<Record<string, string>>({});

    const [checked, setChecked] = useState(false);

    const isFormValid =
        fields.every((field) => formData[field.name]?.trim()) &&
        checked;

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
            className="flex flex-col items-start w-full gap-4"
            onSubmit={handleSubmit}
        >
            <img 
                src={"/mainLogo.svg"}
                className="h-[100px]"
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
            
            <p className={"text-[1rem] text-[#B0B0B0]"}>{subHeader}</p>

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
            <div className="flex w-full">
                <input
                    className=""
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                    required
                />
                <span className="
                    text-[var(--foreground)]
                    mx-[1rem]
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
                text={submitButtonText}
                disabled={!isFormValid}
            />

            
        </form>
    );
}
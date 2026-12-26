'use client';

import Form from "../components/form";
import Footer from "../components/footer";
import Link from "next/link";

export default function SignUpPage() {
    return (
        <>
        <main className="
            flex flex-col rounded-b-[22px]
            bg-[#222222]
            shadow-[4px_5px_12px_rgba(255,255,255,0.16)]
            px-10 py-8
            animate-[slideDown_0.7s_ease-out]
        ">
            <Form 
                header="Welcome Back"
                subHeader="Track. Sell. Grow."
                submitButtonText="Log In My Account"
                fields={[
                    {
                        name: "email",
                        label: "Email Address",
                        type: "email"
                    },
                    {
                        name: "password",
                        label: "Password",
                        type: "password"
                    }
                ]}
            />

            <p className="mt-4 text-sm text-gray-400">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="text-[#0097B2] underline hover:text-[#7ED957] transition-colors"
                >
                    Sign Up
                </Link>
            </p>
        
        </main>

        <Footer />
        </>
    )
}
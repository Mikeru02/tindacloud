'use client';

import Form from "../components/form";

export default function SignUpPage() {
    return (
        <main className="flex justify-center">
            <Form 
                header="Welcome Back"
                subHeader="Track. Sell. Grow."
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
        </main>
    )
}
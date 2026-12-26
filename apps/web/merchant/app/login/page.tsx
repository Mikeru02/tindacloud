'use client';

// import LoginForm from "../components/loginForm";
import Form from "../components/form";
import Footer from "../components/footer";
import Link from "next/link";

export default function LoginPage() {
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
                header="Register Account"
                subHeader="Start managing your store with TindaCloud"
                submitButtonText="Create My Account"
                fields={[
                    {
                        name: "firstName",
                        label: "First Name",
                        type: "text"
                    },
                    {
                        name: "lastName",
                        label: "Last Name",
                        type: "text"
                    },
                    {
                        name: "phoneNumber",
                        label: "Phone Number",
                        type: "text"
                    },
                    {
                        name: "email",
                        label: "Email Address",
                        type: "email"
                    },
                    {
                        name: "password",
                        label: "Password",
                        type: "password"
                    },
                    {
                        name: "confirmPassword",
                        label: "Confirm Password",
                        type: "password"
                    }
                ]}
            />

            <p className="mt-4 text-sm text-gray-400">
                Don't have an account?{" "}
                <Link
                    href="/signup"
                    className="text-[#0097B2] underline hover:text-[#7ED957] transition-colors"
                >
                    Sign Up
                </Link>
            </p>

        </main>
        <Footer />
        </>
    );
}
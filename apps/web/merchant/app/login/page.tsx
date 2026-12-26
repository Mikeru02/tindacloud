'use client';

// import LoginForm from "../components/loginForm";
import Form from "../components/form";

export default function LoginPage() {
    return (
        <main className="flex justify-center ">
            <Form 
                header="Register Account"
                subHeader="Start managing your store with TindaCloud"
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
        </main>
    );
}
'use client';

import Link from "next/link";

const socials = [
    {
        name: "Facebook",
        url: "",
        icon: "/facebook-svgrepo-com.svg"
    },
    {
        name: "Tiktok",
        url: "",
        icon: "/tiktok-svgrepo-com.svg"
    },
    {
        name: "Instagram",
        url: "",
        icon: "/instagram-svgrepo-com.svg"
    },
    {
        name: "Twitter",
        url: "",
        icon: "/twitter-154-svgrepo-com.svg"
    }
]

const navigation = [
    [
        { name: "Home", url: "/" },
        { name: "Plans", url: "/plans" },
        { name: "Updates", url: "/updates" },
        { name: "Learn More", url: "/learn-more" }
    ],
    [
        { name: "About ArchieProductions", url: "https://archieproductions.github.io" },
        { name: "Help & Support", url: "/help-and-support" },
        { name: "Contact Us", url: "/contact-us" }
    ]
];

const legalNavigation = [
    { name: "Privacy Policy", url: "/privacy-policy" },
    { name: "Terms & Conditions", url: "/terms-and-conditions" }
];

export default function Footer() {
    return (
        <footer className="bg-[#444444]/33 rounded-t-[22px]
            flex flex-col
            w-full
            gap-4
            mt-[2rem]
            px-10 py-8
            items-start
            animate-[slideUp_0.7s_ease-out]
        ">
            <img src={"/branding_logo.svg"} className="h-[50px]"/>
            <div className="flex items-center gap-4">
                {socials.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="
                            flex items-center justify-center
                            w-9 h-9
                            rounded-full
                            bg-[#555555]
                            hover:bg-[#16A34A]
                            transition-all duration-300
                            hover:scale-110"
                    >
                        <img
                            src={social.icon}
                            alt={social.name}
                            className="w-5 h-5 object-contain brightness-0 invert"
                        />
                    </a>
                ))}
            </div>

            <p className="w-[60%] text-justify text-[#B0B0B0]">
                TindaCloud is developed and maintained by ArchieProductions, delivering modern cloud-based solutions designed to help local businesses simplify operations, manage sales, and grow in the digital economy. www.archieproductions.github.io
            </p>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                {navigation.map((group, index) => (
                    <nav key={index} className="flex flex-col gap-4">
                        {group.map((item) => (
                            <Link
                                key={item.name}
                                href={item.url}
                                className="
                                    w-fit
                                    text-[#7ED957]
                                    font-bold text-xl
                                    hover:text-[#0097B2]
                                    transition-colors duration-300
                                "
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-14 gap-y-3 mt-6">
                {legalNavigation.map((item) => (
                    <Link
                        key={item.name}
                        href={item.url}
                        className="
                            text-[#E5E5E5]
                            hover:text-[#7ED957]
                            transition-colors duration-300
                        "
                    >
                        {item.name}
                    </Link>
                ))}
            </div>

            <p className="text-[#E5E5E5] mt-2">
                © Copyright TindaCloud 2026 All rights reserved.
            </p>
        </footer>
    )
}
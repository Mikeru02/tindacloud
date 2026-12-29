
'use client';

import Link from "next/link";
import Image from "next/image";

export default function MenuNavigation({
    item,
    onClick
}: MenuNavigationProps) {
    return (
        <Link
            className="
                flex w-full items-center
                min-h-[50px]
                gap-3 px-[10px] py-[9px]

                rounded-[9px]
                border border-[#35d44d]

                bg-transparent
                text-[#14c9b5]

                text-sm font-bold uppercase
                no-underline text-left

                transition-colors duration-200
                hover:bg-[#1a241c]
                focus-visible:bg-[#1a241c]
                focus-visible:outline-none
            "
            href={item.href}
            onClick={onClick}
        >
            <Image
                src={item.icon}
                alt=""
                width={23}
                height={23}
                className="
                    brightness-0
                    invert
                    [filter:invert(66%)_sepia(87%)_saturate(652%)_hue-rotate(91deg)_brightness(97%)_contrast(91%)]
                "
            />

            <span>{item.label}</span>
        </Link>
    );
}

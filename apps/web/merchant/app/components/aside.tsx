'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import MenuNavigation from "./ui/menuNavigation";

export default function Aside({
    menuOpen,
    setMenuOpen,
    navigation
}: AsideProps) {
    const [hasOpened, setHasOpened] = useState(false);

    useEffect(() => {
        if (menuOpen) {
            setHasOpened(true);
        }
    }, [menuOpen]);

    return (
        <>
            {/* Background Scrim */}
            <button
                type="button"
                aria-label="Close navigation menu"
                aria-hidden={!menuOpen}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className={`
                    fixed inset-x-0 top-[68px] bottom-0 z-20
                    w-full border-0
                    bg-black/[0.58]

                    ${menuOpen
                        ? 'pointer-events-auto animate-[aside-fade-in_300ms_ease-in-out_forwards]'
                        : 'pointer-events-none'
                    }

                    ${!menuOpen && hasOpened
                        ? 'animate-[aside-fade-out_300ms_ease-in-out_forwards]'
                        : ''
                    }

                    ${!menuOpen && !hasOpened
                        ? 'opacity-0 invisible'
                        : 'visible'
                    }
                `}
            />

            {/* Navigation Drawer */}
            <nav
                id="dashboard-navigation"
                aria-label="Dashboard navigation"
                aria-hidden={!menuOpen}
                inert={!menuOpen}
                className={`
                    fixed top-[68px] bottom-0 left-0 z-[25]
                    w-[min(88vw,360px)]
                    overflow-y-auto
                    bg-[#121212]
                    px-4 pt-[18px] pb-7
                    shadow-[12px_0_30px_rgba(0,0,0,0.30)]

                    ${menuOpen
                        ? 'animate-[aside-slide-in_300ms_ease-in-out_forwards]'
                        : ''
                    }

                    ${!menuOpen && hasOpened
                        ? 'animate-[aside-slide-out_300ms_ease-in-out_forwards]'
                        : ''
                    }

                    ${!menuOpen && !hasOpened
                        ? '-translate-x-full'
                        : ''
                    }
                `}
            >
                {/* Store Picker */}
                <button
                    type="button"
                    className="
                        flex min-h-[58px] w-full items-center
                        gap-[11px] px-3 py-2
                        rounded-[9px]
                        border border-[#32d64c]
                        bg-transparent
                        text-left text-[#14c9b5]
                        cursor-pointer
                        transition-colors duration-200
                        hover:bg-[#1a241c]
                    "
                >
                    <Image
                        src="/store-sign-svgrepo-com.svg"
                        alt=""
                        width={24}
                        height={24}
                        className="[filter:invert(66%)_sepia(87%)_saturate(652%)_hue-rotate(91deg)_brightness(97%)_contrast(91%)]"
                    />

                    <span className="grid flex-1 gap-0.5">
                        <span className="text-[11px] font-bold uppercase">
                            Current store:
                        </span>

                        <strong className="text-[15px] leading-[1.2] text-[#42d65a]">
                            Juan Tamad Store
                        </strong>
                    </span>

                    <span
                        className="text-[22px] leading-none text-[#42d65a]"
                        aria-hidden="true"
                    >
                        ⌄
                    </span>
                </button>

                {/* Divider */}
                <div className="my-4 h-px bg-[#39d34f]" />

                {/* Navigation Items */}
                <div className="grid gap-3">
                    {navigation.map((item) => (
                        <MenuNavigation
                            key={item.label}
                            item={item}
                            onClick={() => setMenuOpen(false)}
                        />
                    ))}
                </div>
            </nav>
        </>
    );
}
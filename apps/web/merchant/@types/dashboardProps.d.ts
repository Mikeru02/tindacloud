interface DashboardHeaderProps {
    onMenuClick: () => void,
    menuOpen: boolean
}

interface MenuNavigationProps {
    item: {
        label: string;
        href: string;
        icon: string;
    };
    onClick?: () => void;
}

interface AsideProps {
    menuOpen: boolean;
    setMenuOpen: (open: boolean) => void;
    navigation: {
        label: string;
        href: string;
        icon: string;
    }[];
}
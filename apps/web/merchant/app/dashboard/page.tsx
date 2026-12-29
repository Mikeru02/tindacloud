'use client';

import { useState } from 'react';
import DashboardHeader from '../components/dashboard-header';
import Aside from '../components/aside';

const navigation = [
  { label: 'Dashboard', icon: '/dashboard-1-svgrepo-com.svg', href: '/dashboard' },
  { label: 'POS', icon: '/computer-svgrepo-com.svg', href: '/dashboard/pos' },
  { label: 'Inventory', icon: '/clipboard-svgrepo-com.svg', href: '/dashboard/inventory' },
  { label: 'Orders', icon: '/package-svgrepo-com.svg', href: '/dashboard/orders' },
  { label: 'Analytics', icon: '/chart-increasing-svgrepo-com.svg', href: '/dashboard/analytics' },
  { label: 'Customers', icon: '/user-alt-1-svgrepo-com.svg', href: '/dashboard/customers' },
  { label: 'Settings', icon: '/settings-svgrepo-com.svg', href: '/dashboard/settings' },
];

export default function Dashboard() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <main className="m-h-[100dvh]">
            <DashboardHeader menuOpen={menuOpen} onMenuClick={() => setMenuOpen((open) => !open)} />
            <Aside
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
                navigation={navigation}
            />

            <section className="dashboard-content">
                <h1>Dashboard</h1>
                <p>Here’s an overview of your business and recent activity.</p>
            </section>
        </main>
    );
}

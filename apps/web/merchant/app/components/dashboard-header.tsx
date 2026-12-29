'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function DashboardHeader({ onMenuClick, menuOpen }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header__start">
        <button
          type="button"
          className="icon-button menu-button"
          onClick={onMenuClick}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="dashboard-navigation"
        >
          <Image src="/menu-svgrepo-com.svg" alt="" width={28} height={28} />
        </button>
        <Link href="/dashboard" className="dashboard-brand" aria-label="TindaCloud dashboard">
          <Image src="/mainLogo.svg" alt="TindaCloud" width={48} height={38} priority />
        </Link>
      </div>
      <div className="dashboard-header__actions">
        <button type="button" className="icon-button header-action" aria-label="Notifications">
          <Image src="/bell-svgrepo-com.svg" alt="" width={21} height={21} />
        </button>
        <button type="button" className="icon-button header-action" aria-label="Account">
          <Image src="/user-alt-1-svgrepo-com.svg" alt="" width={21} height={21} />
        </button>
      </div>
    </header>
  );
}

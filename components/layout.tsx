'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

const navItems = [
  { href: '/', label: 'Overview', icon: '▦' },
  { href: '/transactions', label: 'Transactions', icon: '▤' },
  { href: '/analysis', label: 'Analysis', icon: '◔' },
  { href: '/add', label: 'Add', icon: '+' },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-icon">$</div>
          <div>
            <p className="brand-title">BudgetWise</p>
            <p className="brand-subtitle">Personal finance dashboard</p>
          </div>
        </div>
        <div className="user-pill">Hi, Nadia</div>
      </header>

      <main className="page-container">{children}</main>

      <nav className="bottom-nav">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? 'nav-item active' : 'nav-item'}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

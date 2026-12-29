'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Handshake, PlusCircle, ShieldCheck } from 'lucide-react';
import { useAppStore } from '@/context/AppStoreContext';

const MOBILE_TABS = [
  { href: '/', label: 'Directory', icon: Building2 },
  { href: '/board', label: 'Board', icon: Handshake },
  { href: '/submit', label: 'Add Biz', icon: PlusCircle },
  { href: '/admin', label: 'Admin', icon: ShieldCheck, isAdmin: true },
];

export function MobileNav() {
  const pathname = usePathname();
  const { pendingCount, hydrated } = useAppStore();

  return (
    <nav
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="grid grid-cols-4">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === '/'
              ? pathname === '/' || pathname.startsWith('/business/')
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold transition ${
                isActive ? 'text-blue-700' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="relative">
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                {tab.isAdmin && hydrated && pendingCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-bold text-white ring-2 ring-white">
                    {pendingCount}
                  </span>
                )}
              </span>
              <span>{tab.label}</span>
              {isActive && (
                <span className="absolute top-0 h-0.5 w-10 rounded-full bg-blue-700" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShieldCheck, Sparkles } from 'lucide-react';
import { useAppStore } from '@/context/AppStoreContext';

const NAV_LINKS = [
  { href: '/', label: 'Directory' },
  { href: '/board', label: 'Referral Board' },
  { href: '/submit', label: 'List Your Business' },
  { href: '/admin', label: 'Admin Panel', isAdmin: true },
];

export function Navbar() {
  const pathname = usePathname();
  const { pendingCount, hydrated } = useAppStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo Mark */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-slate-900 text-white shadow-sm ring-1 ring-blue-600/20">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <div className="flex flex-col leading-none">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-slate-900 group-hover:text-blue-700 transition">
                KBS Connect Hub
              </span>
              <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 sm:inline-flex">
                Kimberley
              </span>
            </div>
            <span className="mt-0.5 text-[11px] font-medium text-slate-500">
              Verified Local Business Network
            </span>
          </div>
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/' || pathname.startsWith('/business/')
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.isAdmin && <ShieldCheck className="h-4 w-4 opacity-80" />}
                <span>{link.label}</span>
                {link.isAdmin && hydrated && pendingCount > 0 && (
                  <span
                    className="ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-amber-500 px-1.5 text-[11px] font-bold text-white shadow-sm"
                    title={`${pendingCount} pending approvals`}
                  >
                    {pendingCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Quick Search */}
        <div className="flex items-center gap-2">
          <Link
            href="/#directory-search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            aria-label="Quick search businesses"
            title="Search Kimberley directory"
          >
            <Search className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}

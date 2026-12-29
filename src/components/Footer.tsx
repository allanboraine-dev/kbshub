import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 pb-24 text-slate-300 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-bold tracking-tight">KBS Connect Hub</span>
              <span className="rounded bg-blue-600/30 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                Phase 2 MVP
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Powered by <strong className="font-semibold text-slate-200">Kimberley Business Spotlight (KBS)</strong> &amp;{' '}
              <strong className="font-semibold text-slate-200">Business Spotlight Media (BSM)</strong> • Technology Partner:{' '}
              <strong className="font-semibold text-blue-300">Boraine Tech (Pty) Ltd</strong>, Kimberley
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
            <Link href="/" className="transition hover:text-white">
              Directory
            </Link>
            <Link href="/board" className="transition hover:text-white">
              Referral Board
            </Link>
            <Link href="/submit" className="transition hover:text-white">
              List Your Business
            </Link>
            <Link href="/admin" className="transition hover:text-white">
              Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

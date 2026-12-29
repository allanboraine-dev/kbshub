'use client';

import { useMemo, useState } from 'react';
import {
  Clock,
  Handshake,
  MessageCircle,
  PlusCircle,
  Share2,
} from 'lucide-react';
import type { OpportunityType } from '@/lib/types';
import {
  buildOpportunityWhatsAppUrl,
  buildWhatsAppShareUrl,
  formatShortDate,
  getExpiryLabel,
} from '@/lib/utils';
import { useAppStore } from '@/context/AppStoreContext';
import { OpportunityModal } from '@/components/OpportunityModal';

const TABS: Array<'All' | OpportunityType> = ['All', 'Looking For', 'Offering', 'Collaboration'];

function getTypeBadgeStyle(type: OpportunityType): string {
  switch (type) {
    case 'Looking For':
      return 'bg-blue-100 text-blue-800 ring-blue-200';
    case 'Offering':
      return 'bg-emerald-100 text-emerald-800 ring-emerald-200';
    case 'Collaboration':
      return 'bg-purple-100 text-purple-800 ring-purple-200';
  }
}

export default function ReferralBoardPage() {
  const { opportunities, createOpportunity, showToast } = useAppStore();
  const [activeTab, setActiveTab] = useState<'All' | OpportunityType>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = useMemo(() => {
    if (activeTab === 'All') return opportunities;
    return opportunities.filter((o) => o.type === activeTab);
  }, [opportunities, activeTab]);

  const handleShare = (title: string, businessName: string, type: OpportunityType) => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://kbsconnecthub.co.za/board';
    const text = `📢 *KBS Referral Board — ${type}*\n*${title}*\nPosted by ${businessName}\n\nView & respond on KBS Connect Hub: ${url}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast('Copied board link! Opening WhatsApp...', 'success');
    if (typeof window !== 'undefined') {
      window.open(buildWhatsAppShareUrl(text), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="hero-grid-pattern relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-8 text-white shadow-sm sm:px-8">
        <div className="animate-aurora-a pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="animate-aurora-b pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200 ring-1 ring-blue-400/30">
              <Handshake className="h-3.5 w-3.5" />
              Structured Referral Board
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Opportunities that don&apos;t get buried in group chats.
            </h1>
            <p className="text-sm text-slate-300 sm:text-base">
              Post what your business needs, offer open capacity, or pitch a Kimberley
              collaboration with clear expiry dates and direct WhatsApp responses.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-400"
          >
            <PlusCircle className="h-4.5 w-4.5" />
            Post an Opportunity
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-1">
        {TABS.map((tab) => {
          const active = activeTab === tab;
          const count =
            tab === 'All'
              ? opportunities.length
              : opportunities.filter((o) => o.type === tab).length;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                active
                  ? 'border-blue-700 bg-blue-700 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Opportunity Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((opp) => {
          const expiry = getExpiryLabel(opp.expiresAt);
          const waUrl = buildOpportunityWhatsAppUrl(opp.businessName, opp.title, opp.whatsapp);

          return (
            <article
              key={opp.id}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              {/* Top Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${getTypeBadgeStyle(
                    opp.type
                  )}`}
                >
                  {opp.type}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    expiry.urgent
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  {expiry.label}
                </span>
              </div>

              {/* Meta */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-900">{opp.businessName}</span>
                <span className="text-slate-300">•</span>
                <span className="font-medium text-blue-700">{opp.category}</span>
              </div>

              {/* Title & Description */}
              <h2 className="mt-2 text-base font-extrabold leading-snug text-slate-900">
                {opp.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{opp.description}</p>

              <p className="mt-3 text-[11px] font-medium text-slate-400">
                Posted {formatShortDate(opp.createdAt)}
              </p>

              {/* Action Row aligned horizontally */}
              <div className="mt-auto flex items-center gap-2 pt-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    showToast(`Opening WhatsApp to reply to ${opp.businessName}`, 'success')
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Respond on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => handleShare(opp.title, opp.businessName, opp.type)}
                  aria-label="Share opportunity to WhatsApp group"
                  title="Share to WhatsApp Group"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <OpportunityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(input) => {
          createOpportunity(input);
        }}
      />
    </div>
  );
}

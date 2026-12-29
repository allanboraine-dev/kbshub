'use client';

import { useState } from 'react';
import {
  Check,
  Download,
  Megaphone,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useAppStore } from '@/context/AppStoreContext';
import { exportBusinessesToCsv, formatZAR, SPOTLIGHT_SLOT_PRICE } from '@/lib/utils';
import { AdminAnalytics } from '@/components/AdminAnalytics';

const FEATURED_SLOT_PRICE = SPOTLIGHT_SLOT_PRICE; // R400 / month per Business of the Month slot

export default function AdminPage() {
  const {
    businesses,
    opportunities,
    sponsors,
    pendingCount,
    totalWhatsappClicks,
    approveBusiness,
    rejectBusiness,
    deleteBusiness,
    toggleFeatured,
    toggleSponsorActive,
    updateSponsor,
    resetDemoData,
    showToast,
  } = useAppStore();

  const [editingSponsorId, setEditingSponsorId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftLabel, setDraftLabel] = useState('');

  const approvedBusinesses = businesses.filter((b) => b.status === 'approved');
  const pendingBusinesses = businesses.filter((b) => b.status === 'pending');
  const activeFeaturedCount = approvedBusinesses.filter((b) => b.isFeatured).length;
  const estMonthlyRevenue = activeFeaturedCount * FEATURED_SLOT_PRICE;

  const handleExportCsv = () => {
    exportBusinessesToCsv(businesses);
    showToast('CSV exported! (kbs-connect-hub-leads.csv)', 'success');
  };

  const startEditSponsor = (id: string, sponsorName: string, label: string) => {
    setEditingSponsorId(id);
    setDraftName(sponsorName);
    setDraftLabel(label);
  };

  const saveEditSponsor = (id: string) => {
    updateSponsor(id, {
      sponsorName: draftName.trim() || 'Sponsor Name',
      label: draftLabel.trim() || 'Sponsored message',
    });
    setEditingSponsorId(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white shadow-sm md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/30">
            <ShieldCheck className="h-3.5 w-3.5" />
            BSM Commercial Engine
          </div>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight">
            Admin &amp; Commercial Control Panel
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Verify listings, manage featured spotlights, control category sponsors, and export lead
            reports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-400 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </button>
        </div>
      </div>

      {/* 5 Live KPI Summary Cards */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Approved Businesses
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {approvedBusinesses.length}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 shadow-sm ${
            pendingCount > 0
              ? 'border-amber-300 bg-amber-50'
              : 'border-slate-200 bg-white'
          }`}
        >
          <p
            className={`text-[11px] font-bold uppercase tracking-wider ${
              pendingCount > 0 ? 'text-amber-800' : 'text-slate-500'
            }`}
          >
            Pending Approvals
          </p>
          <p
            className={`mt-2 text-2xl font-extrabold ${
              pendingCount > 0 ? 'text-amber-700' : 'text-slate-900'
            }`}
          >
            {pendingCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Active Featured Slots
          </p>
          <p className="mt-2 text-2xl font-extrabold text-blue-700">{activeFeaturedCount}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total WhatsApp Clicks
          </p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-600">{totalWhatsappClicks}</p>
        </div>

        <div className="col-span-2 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-4 shadow-sm md:col-span-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
            Est. Monthly Revenue
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {formatZAR(estMonthlyRevenue)}
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-slate-500">
            {activeFeaturedCount} × {formatZAR(FEATURED_SLOT_PRICE)}/mo
          </p>
        </div>
      </section>

      {/* Rich Visual Analytics Section */}
      <AdminAnalytics
        businesses={businesses}
        opportunities={opportunities}
        sponsors={sponsors}
      />

      {/* Section A: Pending Approval Queue */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Section A — Pending Approval Queue
            </h2>
            <p className="text-xs text-slate-500">
              New self-service submissions waiting for KBS verification.
            </p>
          </div>
          {pendingCount > 0 && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
              {pendingCount} Waiting
            </span>
          )}
        </div>

        {pendingBusinesses.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-500">
            All caught up! No pending business submissions in the queue.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {pendingBusinesses.map((biz) => (
              <div
                key={biz.id}
                className="flex flex-col items-start justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">{biz.name}</h3>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                      {biz.category}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {biz.suburb}
                    </span>
                    {biz.featuredRequested && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-300">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        Spotlight Requested ({formatZAR(FEATURED_SLOT_PRICE)}/mo)
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Owner: <strong>{biz.ownerName}</strong> • WhatsApp: {biz.whatsapp}
                  </p>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-500">{biz.tagline}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => approveBusiness(biz.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectBusiness(biz.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section B: Directory & Spotlight Manager Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-extrabold text-slate-900">
            Section B — Directory &amp; Spotlight Manager
          </h2>
          <p className="text-xs text-slate-500">
            Toggle &ldquo;Business of the Month&rdquo; status (billed at {formatZAR(FEATURED_SLOT_PRICE)}/month)
            and track live WhatsApp lead performance.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3">Business</th>
                <th className="px-4 py-3">Category / Suburb</th>
                <th className="px-4 py-3">Spotlight Status</th>
                <th className="px-4 py-3">Expiry</th>
                <th className="px-4 py-3 text-right">WA Clicks</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {approvedBusinesses.map((biz) => (
                <tr key={biz.id} className="transition hover:bg-slate-50/70">
                  <td className="px-6 py-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-slate-900">{biz.name}</span>
                      {biz.featuredRequested && !biz.isFeatured && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-300">
                          <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
                          Requested
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500">{biz.ownerName}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-xs font-semibold text-blue-700">{biz.category}</div>
                    <div className="text-xs text-slate-500">{biz.suburb}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(biz.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                        biz.isFeatured
                          ? 'bg-amber-500 text-white shadow-sm hover:bg-amber-600'
                          : 'border border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${biz.isFeatured ? 'fill-white' : ''}`}
                      />
                      {biz.isFeatured ? 'Featured' : 'Set Featured'}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    {biz.isFeatured && biz.featuredUntil ? biz.featuredUntil : '—'}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {biz.whatsappClicks}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => deleteBusiness(biz.id)}
                      aria-label={`Remove ${biz.name}`}
                      title="Delete / Suspend listing"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section C: Sponsor Banner Manager */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-blue-700" />
            <h2 className="text-base font-extrabold text-slate-900">
              Section C — Category Sponsor Banner Manager
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Toggle active category sponsorships and update banner copy live on the directory.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {sponsors.map((sponsor) => {
            const isEditing = editingSponsorId === sponsor.id;

            return (
              <div
                key={sponsor.id}
                className="flex flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      {sponsor.category}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        sponsor.isActive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {sponsor.isActive ? 'Active' : 'Paused'}
                    </span>
                  </div>

                  {isEditing ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-blue-500"
                        placeholder="Sponsor name"
                      />
                      <input
                        type="text"
                        value={draftLabel}
                        onChange={(e) => setDraftLabel(e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-blue-500"
                        placeholder="Banner copy"
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-bold text-slate-900">{sponsor.sponsorName}</p>
                      <p className="text-xs text-slate-600">{sponsor.label}</p>
                    </div>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => saveEditSponsor(sponsor.id)}
                        className="rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingSponsorId(null)}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          startEditSponsor(sponsor.id, sponsor.sponsorName, sponsor.label)
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        Edit Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSponsorActive(sponsor.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                          sponsor.isActive
                            ? 'bg-slate-900 text-white hover:bg-slate-700'
                            : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                      >
                        {sponsor.isActive ? 'Pause' : 'Activate'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

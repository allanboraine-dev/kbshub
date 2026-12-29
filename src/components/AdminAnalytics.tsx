'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BarChart3,
  Handshake,
  MapPin,
  Megaphone,
  MessageCircle,
  PieChart,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { Business, Opportunity, Sponsor } from '@/lib/types';
import { formatZAR, getExpiryLabel, SPOTLIGHT_SLOT_PRICE } from '@/lib/utils';

interface AdminAnalyticsProps {
  businesses: Business[];
  opportunities: Opportunity[];
  sponsors: Sponsor[];
}

const CATEGORY_COLORS: Record<string, string> = {
  'Tech & Media': '#2563EB',
  'Health & Medical': '#059669',
  'Trades & Construction': '#D97706',
  'Hospitality & Food': '#B45309',
  'Motor & Transport': '#475569',
  'Professional Services': '#1E3A8A',
  'Retail & Lifestyle': '#BE185D',
};

const DONUT_RADIUS = 56;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

export function AdminAnalytics({
  businesses,
  opportunities,
  sponsors,
}: AdminAnalyticsProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const approvedBusinesses = useMemo(
    () => businesses.filter((b) => b.status === 'approved'),
    [businesses]
  );

  const totalClicks = useMemo(
    () => businesses.reduce((sum, b) => sum + b.whatsappClicks, 0),
    [businesses]
  );

  // 1. Top Lead Generators
  const topBusinesses = useMemo(
    () =>
      [...approvedBusinesses]
        .sort((a, b) => b.whatsappClicks - a.whatsappClicks)
        .slice(0, 6),
    [approvedBusinesses]
  );
  const maxBizClicks = Math.max(1, topBusinesses[0]?.whatsappClicks ?? 1);

  // 2. Category Click & Listing Breakdown (for SVG Donut)
  const categoryStats = useMemo(() => {
    const map = new Map<string, { category: string; clicks: number; count: number; color: string }>();
    for (const biz of approvedBusinesses) {
      const existing = map.get(biz.category) ?? {
        category: biz.category,
        clicks: 0,
        count: 0,
        color: CATEGORY_COLORS[biz.category] ?? '#3B82F6',
      };
      existing.clicks += biz.whatsappClicks;
      existing.count += 1;
      map.set(biz.category, existing);
    }

    const sorted = Array.from(map.values()).sort((a, b) => b.clicks - a.clicks);
    const totalCatClicks = sorted.reduce((sum, item) => sum + item.clicks, 0);

    let offset = 0;
    return sorted.map((item) => {
      const ratio = totalCatClicks > 0 ? item.clicks / totalCatClicks : 1 / Math.max(1, sorted.length);
      const length = ratio * DONUT_CIRCUMFERENCE;
      const segment = {
        ...item,
        percent: totalCatClicks > 0 ? Math.round(ratio * 100) : 0,
        strokeDasharray: `${Math.max(0, length - 2)} ${DONUT_CIRCUMFERENCE}`,
        strokeDashoffset: -offset,
      };
      offset += length;
      return segment;
    });
  }, [approvedBusinesses]);

  const activeCategoryDetail = hoveredCategory
    ? categoryStats.find((c) => c.category === hoveredCategory) ?? null
    : null;

  // 3. Suburb Coverage & Clicks
  const suburbStats = useMemo(() => {
    const map = new Map<string, { suburb: string; count: number; clicks: number }>();
    for (const biz of approvedBusinesses) {
      const existing = map.get(biz.suburb) ?? { suburb: biz.suburb, count: 0, clicks: 0 };
      existing.count += 1;
      existing.clicks += biz.whatsappClicks;
      map.set(biz.suburb, existing);
    }
    return Array.from(map.values()).sort(
      (a, b) => b.clicks - a.clicks || b.count - a.count
    );
  }, [approvedBusinesses]);
  const maxSuburbClicks = Math.max(1, ...suburbStats.map((s) => s.clicks));

  // 4. Referral Board & Commercial Pipeline
  const oppBreakdown = useMemo(() => {
    const lookingFor = opportunities.filter((o) => o.type === 'Looking For').length;
    const offering = opportunities.filter((o) => o.type === 'Offering').length;
    const collaboration = opportunities.filter((o) => o.type === 'Collaboration').length;
    const expiringSoon = opportunities.filter((o) => {
      const target = new Date(o.expiresAt).getTime();
      if (Number.isNaN(target)) return false;
      const diffDays = Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24));
      return diffDays > 0 && diffDays <= 7;
    }).length;
    const urgentCount = opportunities.filter((o) => getExpiryLabel(o.expiresAt).urgent).length;

    return { lookingFor, offering, collaboration, expiringSoon, urgentCount };
  }, [opportunities]);

  const activeFeaturedCount = approvedBusinesses.filter((b) => b.isFeatured).length;
  const requestedFeaturedCount = businesses.filter(
    (b) => b.featuredRequested && !b.isFeatured && b.status !== 'rejected'
  ).length;
  const currentMRR = activeFeaturedCount * SPOTLIGHT_SLOT_PRICE;
  const pipelineMRR = (activeFeaturedCount + requestedFeaturedCount) * SPOTLIGHT_SLOT_PRICE;
  const activeSponsorsCount = sponsors.filter((s) => s.isActive).length;
  const avgClicksPerBiz =
    approvedBusinesses.length > 0 ? (totalClicks / approvedBusinesses.length).toFixed(1) : '0.0';

  const featuredClicks = approvedBusinesses
    .filter((b) => b.isFeatured)
    .reduce((sum, b) => sum + b.whatsappClicks, 0);
  const featuredSharePct = totalClicks > 0 ? Math.round((featuredClicks / totalClicks) * 100) : 0;

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4.5 w-4.5 text-blue-700" />
            <h2 className="text-base font-extrabold tracking-tight text-slate-900">
              Performance &amp; Directory Analytics
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Live snapshot of WhatsApp leads, category demand, suburb reach, and commercial pipeline.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-200">
            <TrendingUp className="h-3.5 w-3.5" />
            {avgClicksPerBiz} avg clicks / listing
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-amber-800 ring-1 ring-amber-200">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            Featured drive {featuredSharePct}% of leads
          </span>
        </div>
      </div>

      {/* 2x2 Analytics Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 1. Top Lead Generators */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Top Lead Generators</h3>
              <p className="text-xs text-slate-500">
                Highest-performing approved businesses by tracked WhatsApp clicks
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
              {totalClicks} total
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {topBusinesses.map((biz, idx) => {
              const barWidth = Math.max(4, Math.round((biz.whatsappClicks / maxBizClicks) * 100));
              const sharePct =
                totalClicks > 0 ? Math.round((biz.whatsappClicks / totalClicks) * 100) : 0;

              return (
                <div key={biz.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-extrabold text-slate-600">
                        {idx + 1}
                      </span>
                      <Link
                        href={`/business/${biz.slug}`}
                        className="group inline-flex min-w-0 items-center gap-1 font-bold text-slate-900 hover:text-blue-700"
                      >
                        <span className="truncate">{biz.name}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition group-hover:opacity-100" />
                      </Link>
                      {biz.isFeatured && (
                        <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-500" />
                      )}
                      <span className="hidden truncate rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 sm:inline">
                        {biz.suburb}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[11px] font-medium text-slate-400">{sharePct}%</span>
                      <span className="min-w-[2.2rem] text-right font-extrabold text-slate-900">
                        {biz.whatsappClicks}
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: biz.accentColor || '#1D4ED8',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Clicks by Category (Interactive SVG Donut) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Demand by Category</h3>
              <p className="text-xs text-slate-500">Hover a category to inspect share</p>
            </div>
            <PieChart className="h-4 w-4 text-blue-700" />
          </div>

          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
            {/* SVG Donut Chart */}
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                <circle
                  cx="70"
                  cy="70"
                  r={DONUT_RADIUS}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="16"
                />
                {categoryStats.map((seg) => {
                  const isDimmed =
                    hoveredCategory !== null && hoveredCategory !== seg.category;
                  return (
                    <circle
                      key={seg.category}
                      cx="70"
                      cy="70"
                      r={DONUT_RADIUS}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={hoveredCategory === seg.category ? 19 : 16}
                      strokeDasharray={seg.strokeDasharray}
                      strokeDashoffset={seg.strokeDashoffset}
                      strokeLinecap="butt"
                      opacity={isDimmed ? 0.3 : 1}
                      className="cursor-pointer transition-all duration-200"
                      onMouseEnter={() => setHoveredCategory(seg.category)}
                      onMouseLeave={() => setHoveredCategory(null)}
                    />
                  );
                })}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-extrabold text-slate-900">
                  {activeCategoryDetail ? activeCategoryDetail.clicks : totalClicks}
                </span>
                <span className="max-w-[82px] truncate text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {activeCategoryDetail ? `${activeCategoryDetail.percent}% share` : 'WA clicks'}
                </span>
              </div>
            </div>

            {/* Interactive Legend */}
            <div className="w-full min-w-0 flex-1 space-y-1.5">
              {categoryStats.map((seg) => {
                const isActive = hoveredCategory === seg.category;
                return (
                  <button
                    key={seg.category}
                    type="button"
                    onMouseEnter={() => setHoveredCategory(seg.category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-xs transition ${
                      isActive ? 'bg-slate-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                      <span className="truncate font-semibold text-slate-700">
                        {seg.category}
                      </span>
                    </span>
                    <span className="shrink-0 font-bold text-slate-900">
                      {seg.clicks}{' '}
                      <span className="text-[10px] font-medium text-slate-400">
                        ({seg.percent}%)
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Suburb Reach */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Kimberley Suburb Activity</h3>
              <p className="text-xs text-slate-500">
                Listings &amp; WhatsApp leads across active suburbs
              </p>
            </div>
            <MapPin className="h-4 w-4 text-blue-700" />
          </div>

          <div className="mt-4 space-y-2.5">
            {suburbStats.map((item) => {
              const pct = Math.max(6, Math.round((item.clicks / maxSuburbClicks) * 100));
              return (
                <div key={item.suburb} className="grid grid-cols-12 items-center gap-2 text-xs">
                  <div className="col-span-4 truncate font-semibold text-slate-700">
                    {item.suburb}
                  </div>
                  <div className="col-span-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="col-span-4 whitespace-nowrap text-right text-[11px] font-bold text-slate-800">
                    {item.clicks} clicks{' '}
                    <span className="font-medium text-slate-400">({item.count})</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Commercial Pipeline & Referral Board Health */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
          {/* Revenue Pipeline */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Spotlight Revenue Pipeline
                </h3>
                <p className="text-xs text-slate-500">
                  Confirmed monthly revenue vs pending upgrade requests
                </p>
              </div>
              <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-extrabold text-blue-700">
                {formatZAR(pipelineMRR)}/mo potential
              </span>
            </div>

            <div className="mt-3.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="flex h-full w-full">
                <div
                  className="h-full bg-blue-700 transition-all duration-500"
                  style={{
                    width:
                      pipelineMRR > 0
                        ? `${Math.round((currentMRR / pipelineMRR) * 100)}%`
                        : '0%',
                  }}
                />
                <div
                  className="h-full bg-amber-400 transition-all duration-500"
                  style={{
                    width:
                      pipelineMRR > 0
                        ? `${Math.round(
                            ((pipelineMRR - currentMRR) / pipelineMRR) * 100
                          )}%`
                        : '0%',
                  }}
                />
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-700" />
                Active: <strong className="text-slate-900">{formatZAR(currentMRR)}/mo</strong> (
                {activeFeaturedCount} slots)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                Requested:{' '}
                <strong className="text-amber-700">
                  {formatZAR(requestedFeaturedCount * SPOTLIGHT_SLOT_PRICE)}/mo
                </strong>{' '}
                ({requestedFeaturedCount})
              </span>
            </div>
          </div>

          {/* Referral Board & Sponsors Mini Metrics */}
          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-4">
            <div className="rounded-xl bg-blue-50/70 p-3">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                <Handshake className="h-3 w-3" />
                Looking For
              </div>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {oppBreakdown.lookingFor}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50/70 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Offering
              </div>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {oppBreakdown.offering}
              </p>
            </div>
            <div className="rounded-xl bg-purple-50/70 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                Collab
              </div>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {oppBreakdown.collaboration}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100/90 p-3">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                <Megaphone className="h-3 w-3" />
                Sponsors
              </div>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {activeSponsorsCount}
                <span className="text-xs font-semibold text-slate-400">
                  /{sponsors.length}
                </span>
              </p>
            </div>
          </div>

          {oppBreakdown.expiringSoon > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs">
              <span className="font-semibold text-amber-900">
                {oppBreakdown.expiringSoon} referral{' '}
                {oppBreakdown.expiringSoon === 1 ? 'opportunity expires' : 'opportunities expire'}{' '}
                within 7 days
              </span>
              <Link href="/board" className="font-extrabold text-amber-800 hover:underline">
                View Board →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

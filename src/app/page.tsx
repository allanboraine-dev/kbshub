'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Handshake,
  MapPin,
  Megaphone,
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORIES, SUBURBS, type BusinessCategory, type KimberleySuburb } from '@/lib/types';
import { useAppStore } from '@/context/AppStoreContext';
import { BusinessCard } from '@/components/BusinessCard';
import { SpotlightCarousel } from '@/components/SpotlightCarousel';
import { HeroVisualLayer } from '@/components/HeroVisualLayer';

export default function HomePage() {
  const { businesses, opportunities, sponsors, totalWhatsappClicks } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BusinessCategory>('All');
  const [selectedSuburb, setSelectedSuburb] = useState<'All' | KimberleySuburb>('All');

  const approvedBusinesses = useMemo(
    () => businesses.filter((b) => b.status === 'approved'),
    [businesses]
  );

  const featuredBusinesses = useMemo(
    () => approvedBusinesses.filter((b) => b.isFeatured),
    [approvedBusinesses]
  );

  const activeSponsor = useMemo(() => {
    if (selectedCategory !== 'All') {
      const exactMatch = sponsors.find((s) => s.isActive && s.category === selectedCategory);
      if (exactMatch) return exactMatch;
    }
    return sponsors.find((s) => s.isActive) ?? null;
  }, [sponsors, selectedCategory]);

  const filteredBusinesses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return approvedBusinesses
      .filter((b) => {
        if (selectedCategory !== 'All' && b.category !== selectedCategory) return false;
        if (selectedSuburb !== 'All' && b.suburb !== selectedSuburb) return false;
        if (!q) return true;

        const haystack = [
          b.name,
          b.tagline,
          b.description,
          b.category,
          b.suburb,
          ...b.services,
        ]
          .join(' ')
          .toLowerCase();

        return haystack.includes(q);
      })
      .sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return b.whatsappClicks - a.whatsappClicks;
      });
  }, [approvedBusinesses, searchQuery, selectedCategory, selectedSuburb]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All' || selectedSuburb !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSuburb('All');
  };

  return (
    <div className="min-h-screen">
      {/* 1. Hero & "Business of the Month" Spotlight Banner */}
      <section className="hero-grid-pattern relative overflow-hidden bg-slate-900 text-white">
        <HeroVisualLayer />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="animate-cinema-up space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs font-semibold text-blue-200">
                <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                Kimberley Business Spotlight × Business Spotlight Media
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Kimberley&apos;s Digital Home for{' '}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                  Local Business.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Discover verified local businesses, swap real opportunities, and connect straight
                on WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#directory-search"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500"
                >
                  <Search className="h-4 w-4" />
                  Browse Directory
                </a>
                <Link
                  href="/submit"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-400 hover:bg-slate-800"
                >
                  List Your Business
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Live Stats Strip */}
              <div className="grid grid-cols-3 gap-3 border-t border-slate-800 pt-6 sm:max-w-lg">
                <div className="rounded-xl bg-slate-800/60 p-3 ring-1 ring-white/10">
                  <div className="flex items-center gap-1.5 text-lg font-extrabold text-white sm:text-2xl">
                    <Building2 className="h-4 w-4 text-blue-400 sm:h-5 sm:w-5" />
                    {approvedBusinesses.length}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                    Verified Businesses
                  </div>
                </div>
                <div className="rounded-xl bg-slate-800/60 p-3 ring-1 ring-white/10">
                  <div className="flex items-center gap-1.5 text-lg font-extrabold text-white sm:text-2xl">
                    <Handshake className="h-4 w-4 text-amber-400 sm:h-5 sm:w-5" />
                    {opportunities.length}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                    Active Opportunities
                  </div>
                </div>
                <div className="rounded-xl bg-slate-800/60 p-3 ring-1 ring-white/10">
                  <div className="flex items-center gap-1.5 text-lg font-extrabold text-white sm:text-2xl">
                    <MessageCircle className="h-4 w-4 text-emerald-400 sm:h-5 sm:w-5" />
                    {totalWhatsappClicks}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                    WhatsApp Connections
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Spotlight Carousel */}
            <div className="lg:col-span-5">
              <SpotlightCarousel featuredBusinesses={featuredBusinesses} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* 2. Sponsored Category Banner Slot (BSM Monetization Demo) */}
        {activeSponsor && (
          <div
            className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-slate-50 p-4 shadow-sm sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex items-start gap-3 sm:items-center">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                style={{ backgroundColor: activeSponsor.accentColor || '#1D4ED8' }}
              >
                <Megaphone className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                    Sponsored • {activeSponsor.category}
                  </span>
                  <span className="text-sm font-extrabold text-slate-900">
                    {activeSponsor.sponsorName}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                  {activeSponsor.label}
                </p>
              </div>
            </div>
            <a
              href={activeSponsor.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
            >
              {activeSponsor.ctaText}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* 3. Search & Multi-Filter Bar */}
        <section
          id="directory-search"
          className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {/* Keyword Search */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, service, category, or suburb (e.g. solar, Herlear, physio)..."
                aria-label="Search Kimberley businesses"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Suburb Dropdown */}
            <div className="relative flex items-center md:w-56">
              <MapPin className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
              <select
                value={selectedSuburb}
                onChange={(e) => setSelectedSuburb(e.target.value as 'All' | KimberleySuburb)}
                aria-label="Filter by Kimberley suburb"
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-8 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="All">All Suburbs</option>
                {SUBURBS.map((suburb) => (
                  <option key={suburb} value={suburb}>
                    {suburb}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-slate-400" />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>

          {/* Scrollable Category Filter Pills */}
          <div className="no-scrollbar mt-3.5 flex items-center gap-2 overflow-x-auto pb-1">
            {(['All', ...CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-blue-700 bg-blue-700 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              Verified Local Directory
            </h2>
            <p className="text-xs text-slate-500">
              Showing <strong className="text-slate-800">{filteredBusinesses.length}</strong>{' '}
              verified {filteredBusinesses.length === 1 ? 'business' : 'businesses'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {selectedSuburb !== 'All' ? ` • ${selectedSuburb}` : ''}
            </p>
          </div>
          <Link
            href="/board"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 transition hover:text-blue-800"
          >
            View Referral Board ({opportunities.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 4. Equal-Height Directory Grid with Staggered Entrance */}
        {filteredBusinesses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBusinesses.map((biz, idx) => (
              <div
                key={biz.id}
                className="animate-cinema-up h-full"
                style={{ animationDelay: `${Math.min(idx, 8) * 55}ms` }}
              >
                <BusinessCard business={biz} />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Search className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              No matching Kimberley businesses found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your filters or searching a different keyword or suburb.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-800"
            >
              Show All Businesses
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

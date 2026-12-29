'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import type { Business } from '@/lib/types';
import { buildBusinessWhatsAppUrl } from '@/lib/utils';
import { useAppStore } from '@/context/AppStoreContext';
import { BusinessAvatar } from './BusinessAvatar';

interface SpotlightCarouselProps {
  featuredBusinesses: Business[];
}

export function SpotlightCarousel({ featuredBusinesses }: SpotlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { incrementWhatsappClicks, showToast } = useAppStore();

  const total = featuredBusinesses.length;

  useEffect(() => {
    if (total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [total, activeIndex]);

  if (total === 0) return null;

  const safeIndex = activeIndex % total;
  const current = featuredBusinesses[safeIndex];
  const whatsappUrl = buildBusinessWhatsAppUrl(current.name, current.whatsapp);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-800/75 p-5 shadow-2xl shadow-blue-950/40 backdrop-blur-xl sm:p-6">
      {/* Subtle banner backdrop when available */}
      {current.bannerUrl && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={`bg-${current.id}`}
            src={current.bannerUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 transition-opacity duration-700"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/85 to-slate-900/70" />
        </>
      )}

      {/* Subtle accent glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-30 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: current.accentColor }}
      />

      {/* Cinematic auto-advance progress bar */}
      {total > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-slate-700/50">
          <div
            key={`progress-${current.id}-${safeIndex}`}
            className="animate-spotlight-progress h-full bg-gradient-to-r from-blue-400 via-sky-300 to-amber-400"
          />
        </div>
      )}

      {/* Header row */}
      <div className="relative flex items-center justify-between gap-2">
        <span className="featured-glint inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/40">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          Business of the Month
        </span>

        {total > 1 && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured business"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-600/80 bg-slate-900/60 text-slate-300 transition hover:border-blue-400 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured business"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-600/80 bg-slate-900/60 text-slate-300 transition hover:border-blue-400 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Animated Spotlight Slide Content */}
      <div key={current.id} className="animate-spotlight-in relative">
        <div className="mt-5 flex items-start gap-4">
          <BusinessAvatar
            name={current.name}
            src={current.logoUrl}
            accentColor={current.accentColor}
            size="md"
            className="ring-2 ring-white/20"
          />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-extrabold tracking-tight text-white sm:text-xl">
              {current.name}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-md bg-blue-500/20 px-2 py-0.5 text-[11px] font-semibold text-blue-200 ring-1 ring-blue-400/25">
                {current.category}
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-md bg-slate-900/60 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                <MapPin className="h-3 w-3 text-slate-400" />
                {current.suburb}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-300">
          {current.tagline}
        </p>

        {/* CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              incrementWhatsappClicks(current.id);
              showToast(`Opening WhatsApp chat with ${current.name}`, 'success');
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <Link
            href={`/business/${current.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-blue-400 hover:bg-slate-900"
          >
            View Profile
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Pagination Dots */}
      {total > 1 && (
        <div className="relative mt-4 flex items-center justify-center gap-1.5">
          {featuredBusinesses.map((biz, idx) => (
            <button
              key={biz.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show spotlight ${biz.name}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === safeIndex ? 'w-6 bg-amber-400' : 'w-1.5 bg-slate-600 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

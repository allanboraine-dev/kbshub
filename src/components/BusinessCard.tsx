'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import type { Business } from '@/lib/types';
import { buildBusinessWhatsAppUrl, buildTelUrl } from '@/lib/utils';
import { useAppStore } from '@/context/AppStoreContext';
import { BusinessAvatar, SafeBanner } from './BusinessAvatar';

interface BusinessCardProps {
  business: Business;
  previewMode?: boolean;
}

export function BusinessCard({ business, previewMode = false }: BusinessCardProps) {
  const { incrementWhatsappClicks, showToast } = useAppStore();
  const whatsappUrl = buildBusinessWhatsAppUrl(business.name, business.whatsapp);
  const telUrl = buildTelUrl(business.phone);

  const handleWhatsAppClick = () => {
    if (previewMode) return;
    incrementWhatsappClicks(business.id);
    showToast(`Opening WhatsApp chat with ${business.name}`, 'success');
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/10">
      {/* Bounded 16:9 Banner Header with Cinematic Hover Sheen */}
      <div className="cinema-sheen">
        <SafeBanner
          src={business.bannerUrl}
          alt={`${business.name} banner`}
          accentColor={business.accentColor}
          category={business.category}
          businessName={business.name}
          suburb={business.suburb}
          variant="card"
        >
          <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center justify-between gap-2">
            {business.isFeatured ? (
              <span className="featured-glint inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                <Star className="h-3 w-3 fill-white" />
                Featured
              </span>
            ) : (
              <span />
            )}

            {business.status === 'approved' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-sm">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            )}
          </div>

          {business.partnerBadge && (
            <div className="absolute bottom-2.5 left-3">
              <span className="inline-flex items-center rounded-md bg-slate-900/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-200 ring-1 ring-white/15 backdrop-blur-sm">
                {business.partnerBadge}
              </span>
            </div>
          )}
        </SafeBanner>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Avatar + Identity */}
        <div className="flex items-start gap-3.5">
          <BusinessAvatar
            name={business.name}
            src={business.logoUrl}
            accentColor={business.accentColor}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition">
              {previewMode ? (
                business.name
              ) : (
                <Link href={`/business/${business.slug}`} className="hover:underline">
                  {business.name}
                </Link>
              )}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                {business.category}
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                <MapPin className="h-3 w-3 text-slate-400" />
                {business.suburb}
              </span>
            </div>
          </div>
        </div>

        {/* 2-line Clamped Tagline */}
        <p className="mt-3.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {business.tagline || business.description}
        </p>

        {/* Action Row aligned across equal-height cards */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          {previewMode ? (
            <button
              type="button"
              disabled
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
          ) : (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          )}

          {previewMode ? (
            <button
              type="button"
              disabled
              aria-label="Call business"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600"
            >
              <Phone className="h-4 w-4" />
            </button>
          ) : (
            <a
              href={telUrl}
              aria-label={`Call ${business.name}`}
              title={`Call ${business.phone}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <Phone className="h-4 w-4" />
            </a>
          )}

          {previewMode ? (
            <span className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-600">
              Profile
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          ) : (
            <Link
              href={`/business/${business.slug}`}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Profile
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Car,
  Cpu,
  HeartPulse,
  ShoppingBag,
  Utensils,
  Wrench,
} from 'lucide-react';
import type { BusinessCategory } from '@/lib/types';
import { getInitials } from '@/lib/utils';

export function getCategoryIcon(category: BusinessCategory, className = 'w-5 h-5') {
  switch (category) {
    case 'Health & Medical':
      return <HeartPulse className={className} />;
    case 'Trades & Construction':
      return <Wrench className={className} />;
    case 'Tech & Media':
      return <Cpu className={className} />;
    case 'Hospitality & Food':
      return <Utensils className={className} />;
    case 'Motor & Transport':
      return <Car className={className} />;
    case 'Professional Services':
      return <Briefcase className={className} />;
    case 'Retail & Lifestyle':
      return <ShoppingBag className={className} />;
    default:
      return <Briefcase className={className} />;
  }
}

interface SafeBannerProps {
  src?: string;
  alt: string;
  accentColor: string;
  category: BusinessCategory;
  businessName?: string;
  suburb?: string;
  variant?: 'card' | 'hero';
  children?: React.ReactNode;
}

/**
 * Safe, bounded banner container that renders rich CSS/SVG brand covers
 * with a centered glassmorphic emblem automatically when no external image
 * is provided or if an image fails to load.
 */
export function SafeBanner({
  src,
  alt,
  accentColor,
  category,
  businessName,
  suburb,
  variant = 'card',
  children,
}: SafeBannerProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src) && !imgError;

  const containerClass =
    variant === 'hero'
      ? 'relative overflow-hidden aspect-[21/9] min-h-[185px] w-full max-h-[360px] rounded-2xl sm:min-h-0'
      : 'relative overflow-hidden aspect-[16/9] w-full';

  const patternId = `grid-${category.replace(/\W+/g, '')}-${variant}`;

  return (
    <div
      className={containerClass}
      style={{
        background: `linear-gradient(135deg, ${accentColor} 0%, #0F172A 100%)`,
      }}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative h-full w-full overflow-hidden">
          {/* Decorative inline SVG diamond-facet & grid pattern */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
            viewBox="0 0 400 225"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id={patternId}
                width="26"
                height="26"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 26 0 L 0 0 0 26"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                />
              </pattern>
            </defs>
            <rect width="400" height="225" fill={`url(#${patternId})`} />
            <circle cx="340" cy="40" r="95" fill="#FFFFFF" fillOpacity="0.16" />
            <circle cx="48" cy="205" r="82" fill="#FFFFFF" fillOpacity="0.12" />
            {/* Faceted diamond skyline accents */}
            <polygon points="290,225 365,65 400,130 400,225" fill="#FFFFFF" fillOpacity="0.1" />
            <polygon points="235,225 310,115 355,225" fill="#FFFFFF" fillOpacity="0.07" />
            <polygon points="200,22 216,38 200,54 184,38" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" />
          </svg>

          {/* Subtle glowing ambient core */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl"
            style={{ backgroundColor: '#FFFFFF' }}
          />

          {/* Crisp centered glassmorphic brand cover emblem */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <div
              className={`flex items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white shadow-lg backdrop-blur-md ${
                variant === 'hero' ? 'h-16 w-16' : 'h-12 w-12'
              }`}
            >
              {getCategoryIcon(
                category,
                variant === 'hero' ? 'h-8 w-8 stroke-[1.75]' : 'h-6 w-6 stroke-[1.75]'
              )}
            </div>

            {businessName && variant === 'card' && (
              <p className="mt-2.5 max-w-[85%] truncate text-sm font-extrabold tracking-tight text-white drop-shadow-sm">
                {businessName}
              </p>
            )}

            <p className="mt-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
              <span>{category}</span>
              {suburb && variant === 'card' && (
                <>
                  <span className="h-1 w-1 rounded-full bg-amber-300" />
                  <span>{suburb}</span>
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Subtle gradient scrim for badge readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-slate-950/20" />

      {children}
    </div>
  );
}

interface BusinessAvatarProps {
  name: string;
  src?: string;
  accentColor: string;
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Bounded square logo / stylized monogram avatar with zero broken-image risk.
 */
export function BusinessAvatar({
  name,
  src,
  accentColor,
  size = 'md',
  className = '',
}: BusinessAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src) && !imgError;

  const sizeClass =
    size === 'lg'
      ? 'h-20 w-20 rounded-2xl text-2xl ring-4 ring-white shadow-lg'
      : 'h-14 w-14 rounded-xl text-base ring-2 ring-white shadow-sm';

  return (
    <div
      className={`relative aspect-square shrink-0 overflow-hidden flex items-center justify-center font-bold tracking-tight text-white ${sizeClass} ${className}`}
      style={{
        background: showImage
          ? '#061325'
          : `linear-gradient(145deg, ${accentColor} 0%, #0F172A 100%)`,
      }}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${name} logo`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="select-none">{getInitials(name)}</span>
      )}
    </div>
  );
}

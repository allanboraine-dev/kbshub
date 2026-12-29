'use client';

import { useState } from 'react';
import { BadgeCheck, MessageCircle, Sparkles } from 'lucide-react';

/**
 * Animated cinematic hero visual layer:
 * - Local generated Kimberley architectural artwork with slow Ken Burns motion
 * - Animated inline SVG Diamond City network illustration with pulsing nodes
 * - Floating glassmorphic micro-badges on desktop
 */
export function HeroVisualLayer() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Local Ken Burns Hero Artwork */}
      {!imgError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/hero-kimberley.jpg"
          alt=""
          onError={() => setImgError(true)}
          className="animate-ken-burns h-full w-full object-cover object-center opacity-45 mix-blend-lighten"
        />
      )}

      {/* 2. Atmospheric corporate dark-slate scrim for crisp text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-900/78 to-slate-900/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

      {/* 3. Animated drifting aurora orbs */}
      <div className="animate-aurora-a absolute -left-24 top-0 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
      <div className="animate-aurora-b absolute bottom-0 right-0 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />

      {/* 4. Animated Kimberley "Diamond Network" Inline SVG Illustration */}
      <svg
        className="absolute -right-24 -top-12 h-[520px] w-[520px] opacity-35 sm:-right-12 lg:right-4 lg:opacity-45"
        viewBox="0 0 500 500"
        fill="none"
      >
        <defs>
          <radialGradient id="kbsNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="kbsLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Central rotating geometric diamond orbit */}
        <g className="animate-diamond-spin">
          <polygon
            points="250,45 455,250 250,455 45,250"
            stroke="#3B82F6"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <polygon
            points="250,95 405,250 250,405 95,250"
            stroke="#F59E0B"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
        </g>

        {/* Pulsing radar rings */}
        <circle
          cx="250"
          cy="250"
          r="90"
          stroke="#60A5FA"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          className="animate-pulse-ring"
        />
        <circle
          cx="250"
          cy="250"
          r="145"
          stroke="#F59E0B"
          strokeOpacity="0.25"
          strokeWidth="1"
          className="animate-pulse-ring"
          style={{ animationDelay: '1.4s' }}
        />

        {/* Animated flowing connection paths */}
        <path
          d="M95 160 Q180 120 250 250 T410 320"
          stroke="url(#kbsLineGrad)"
          strokeWidth="1.6"
          className="animate-dash-flow"
        />
        <path
          d="M120 355 Q200 280 250 250 T380 140"
          stroke="url(#kbsLineGrad)"
          strokeWidth="1.4"
          className="animate-dash-flow"
          style={{ animationDelay: '0.6s' }}
        />
        <path
          d="M250 75 L250 425"
          stroke="#60A5FA"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Glowing central Kimberley hub core */}
        <circle cx="250" cy="250" r="44" fill="url(#kbsNodeGlow)" />
        <circle cx="250" cy="250" r="6" fill="#FBBF24" />

        {/* Suburb network nodes */}
        <g>
          <circle cx="95" cy="160" r="5" fill="#60A5FA" />
          <circle cx="380" cy="140" r="5" fill="#34D399" />
          <circle cx="410" cy="320" r="5" fill="#FBBF24" />
          <circle cx="120" cy="355" r="5" fill="#93C5FD" />
        </g>
      </svg>

      {/* 5. Floating Glassmorphic Micro-Badges (Desktop only so mobile stays uncluttered) */}
      <div className="animate-float-slow absolute left-[52%] top-6 hidden items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/65 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 shadow-lg backdrop-blur-md xl:flex">
        <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
        KBS Verified Network
      </div>

      <div className="animate-float-delayed absolute bottom-6 left-[49%] hidden items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/65 px-3 py-1.5 text-[11px] font-semibold text-blue-200 shadow-lg backdrop-blur-md xl:flex">
        <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
        Instant WhatsApp Connect
      </div>

      <div className="animate-float-slow absolute right-8 top-5 hidden items-center gap-1.5 rounded-full border border-amber-400/25 bg-slate-900/65 px-3 py-1.5 text-[11px] font-semibold text-amber-300 shadow-lg backdrop-blur-md xl:flex">
        <Sparkles className="h-3.5 w-3.5 text-amber-400" />
        Diamond City Hub
      </div>

      {/* Bottom hairline horizon glow */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
    </div>
  );
}

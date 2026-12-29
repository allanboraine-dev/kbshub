'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  MessageCircle,
  PlusCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  CATEGORIES,
  SUBURBS,
  type Business,
  type BusinessCategory,
  type KimberleySuburb,
} from '@/lib/types';
import {
  buildSpotlightUpgradeWhatsAppUrl,
  formatSADisplayPhone,
  SPOTLIGHT_SLOT_PRICE,
} from '@/lib/utils';
import { useAppStore } from '@/context/AppStoreContext';
import { BusinessCard } from '@/components/BusinessCard';

const ACCENT_COLORS = [
  { label: 'Corporate Blue', hex: '#1D4ED8' },
  { label: 'Dark Slate', hex: '#0F172A' },
  { label: 'Emerald Trust', hex: '#059669' },
  { label: 'Spotlight Gold', hex: '#D97706' },
  { label: 'Royal Purple', hex: '#7C3AED' },
  { label: 'Crimson', hex: '#BE123C' },
];

export default function SubmitBusinessPage() {
  const { submitBusiness } = useAppStore();

  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('Tech & Media');
  const [suburb, setSuburb] = useState<KimberleySuburb>('Herlear');
  const [whatsapp, setWhatsapp] = useState('');
  const [phone, setPhone] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [servicesInput, setServicesInput] = useState('');
  const [hours, setHours] = useState('Mon–Fri 08:00–17:00');
  const [address, setAddress] = useState('');
  const [website, setWebsite] = useState('');
  const [accentColor, setAccentColor] = useState('#1D4ED8');
  const [featuredRequested, setFeaturedRequested] = useState(false);

  const [error, setError] = useState('');
  const [submittedBiz, setSubmittedBiz] = useState<Business | null>(null);

  const previewBusiness: Business = useMemo(
    () => ({
      id: 'preview-biz',
      slug: 'preview',
      name: name.trim() || 'Your Business Name',
      ownerName: ownerName.trim() || 'Owner Name',
      category,
      suburb,
      whatsapp: whatsapp ? formatSADisplayPhone(whatsapp) : '+27 82 000 0000',
      phone: phone ? formatSADisplayPhone(phone) : '+27 53 000 0000',
      tagline:
        tagline.trim() ||
        'Short value proposition showing Kimberley customers why they should choose you.',
      description: description.trim(),
      services: servicesInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      hours: hours.trim() || 'Mon–Fri 08:00–17:00',
      address: address.trim() || `${suburb}, Kimberley`,
      website: website.trim() || undefined,
      accentColor,
      status: 'approved',
      isFeatured: false,
      whatsappClicks: 0,
      createdAt: new Date().toISOString(),
    }),
    [
      name,
      ownerName,
      category,
      suburb,
      whatsapp,
      phone,
      tagline,
      description,
      servicesInput,
      hours,
      address,
      website,
      accentColor,
    ]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !ownerName.trim() || !whatsapp.trim() || !tagline.trim()) {
      setError('Please fill in Business Name, Owner Name, WhatsApp Number, and Tagline.');
      return;
    }

    const services = servicesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const created = submitBusiness({
      name,
      ownerName,
      category,
      suburb,
      whatsapp,
      phone: phone || whatsapp,
      tagline,
      description: description.trim() || tagline.trim(),
      services,
      hours,
      address,
      website,
      accentColor,
      featuredRequested,
    });

    setError('');
    setSubmittedBiz(created);
  };

  if (submittedBiz) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">
            Listing Submitted for Review!
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Thank you, <strong className="text-slate-900">{submittedBiz.ownerName}</strong>.{' '}
            <strong className="text-slate-900">{submittedBiz.name}</strong> has been added to
            the <strong className="text-blue-700">KBS Admin Approval Queue</strong>. Once
            verified, your business will go live in the Kimberley directory.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {submittedBiz.featuredRequested && (
              <a
                href={buildSpotlightUpgradeWhatsAppUrl(
                  submittedBiz.name,
                  submittedBiz.ownerName,
                  submittedBiz.suburb
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-400"
              >
                <MessageCircle className="h-4 w-4" />
                Request Spotlight (R{SPOTLIGHT_SLOT_PRICE}/mo)
              </a>
            )}
            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              <ShieldCheck className="h-4 w-4" />
              Preview in Admin Panel
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
          <PlusCircle className="h-3.5 w-3.5" />
          Self-Service Onboarding
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          List Your Business on KBS Connect Hub
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Submit your details in under two minutes. All listings are reviewed by KBS Admin to keep
          the Kimberley directory verified and trustworthy.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 sm:p-7"
        >
          {error && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="biz-name" className="mb-1 block text-xs font-bold text-slate-700">
                Business Name *
              </label>
              <input
                id="biz-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kimberley Solar & Backup"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label htmlFor="owner-name" className="mb-1 block text-xs font-bold text-slate-700">
                Owner / Contact Name *
              </label>
              <input
                id="owner-name"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Pieter Botha"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="biz-category" className="mb-1 block text-xs font-bold text-slate-700">
                Category
              </label>
              <select
                id="biz-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="biz-suburb" className="mb-1 block text-xs font-bold text-slate-700">
                Suburb
              </label>
              <select
                id="biz-suburb"
                value={suburb}
                onChange={(e) => setSuburb(e.target.value as KimberleySuburb)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                {SUBURBS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="biz-whatsapp" className="mb-1 block text-xs font-bold text-slate-700">
                WhatsApp Number *
              </label>
              <input
                id="biz-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="082 364 6800"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              {whatsapp && (
                <p className="mt-1 text-[11px] font-medium text-emerald-700">
                  Formatted: {formatSADisplayPhone(whatsapp)}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="biz-phone" className="mb-1 block text-xs font-bold text-slate-700">
                Office / Call Number
              </label>
              <input
                id="biz-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="053 831 0000"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="biz-tagline" className="mb-1 block text-xs font-bold text-slate-700">
              One-Line Tagline *
            </label>
            <input
              id="biz-tagline"
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Same-day electrical repairs and COCs across Kimberley."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="biz-description"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              Full Description
            </label>
            <textarea
              id="biz-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell local customers about your experience, guarantees, and what sets you apart..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label htmlFor="biz-services" className="mb-1 block text-xs font-bold text-slate-700">
              Services (comma-separated tags)
            </label>
            <input
              id="biz-services"
              type="text"
              value={servicesInput}
              onChange={(e) => setServicesInput(e.target.value)}
              placeholder="e.g. Solar Installs, Backup Inverters, Electrical COCs"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="biz-hours" className="mb-1 block text-xs font-bold text-slate-700">
                Trading Hours
              </label>
              <input
                id="biz-hours"
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="Mon–Fri 08:00–17:00"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label htmlFor="biz-address" className="mb-1 block text-xs font-bold text-slate-700">
                Address / Service Area
              </label>
              <input
                id="biz-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. 12 Memorial Rd, Monument Heights"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="biz-website" className="mb-1 block text-xs font-bold text-slate-700">
              Website (optional)
            </label>
            <input
              id="biz-website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://yourbusiness.co.za"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Accent Brand Color Picker */}
          <div>
            <span className="mb-2 block text-xs font-bold text-slate-700">
              Brand Accent Color (for Banner &amp; Monogram)
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {ACCENT_COLORS.map((color) => {
                const selected = accentColor === color.hex;
                return (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => setAccentColor(color.hex)}
                    title={color.label}
                    aria-label={color.label}
                    className={`h-9 w-9 rounded-xl transition ${
                      selected
                        ? 'scale-110 ring-2 ring-slate-900 ring-offset-2'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Optional Business of the Month Spotlight Request */}
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 transition hover:border-amber-300 hover:bg-amber-50">
            <input
              type="checkbox"
              checked={featuredRequested}
              onChange={(e) => setFeaturedRequested(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-amber-400 text-amber-600 focus:ring-amber-500"
            />
            <div className="text-xs leading-relaxed">
              <div className="flex flex-wrap items-center gap-1.5 font-extrabold text-slate-900">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                Request Business of the Month Spotlight (R{SPOTLIGHT_SLOT_PRICE}/mo)
              </div>
              <p className="mt-0.5 text-slate-600">
                Optional upgrade — no payment is taken online. Your listing will be tagged for
                featured placement and you can confirm directly with BSM/KBS Admin on WhatsApp.
              </p>
            </div>
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-800"
          >
            Submit Listing for Verification
          </button>
        </form>

        {/* Live Card Preview */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Eye className="h-4 w-4 text-blue-700" />
              Live Directory Card Preview
            </div>
            <BusinessCard business={previewBusiness} previewMode />
            <p className="text-xs leading-relaxed text-slate-500">
              This is how your verified business will appear in the Kimberley Directory once
              approved by KBS Admin.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

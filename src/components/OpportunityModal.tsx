'use client';

import React, { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';
import {
  CATEGORIES,
  type BusinessCategory,
  type CreateOpportunityInput,
  type OpportunityType,
} from '@/lib/types';

interface OpportunityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (input: CreateOpportunityInput) => void;
}

const OPP_TYPES: OpportunityType[] = ['Looking For', 'Offering', 'Collaboration'];
const EXPIRY_OPTIONS: Array<7 | 14 | 30> = [7, 14, 30];

export function OpportunityModal({ isOpen, onClose, onSubmit }: OpportunityModalProps) {
  const [type, setType] = useState<OpportunityType>('Looking For');
  const [businessName, setBusinessName] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('Tech & Media');
  const [description, setDescription] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [expiryDays, setExpiryDays] = useState<7 | 14 | 30>(14);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !title.trim() || !description.trim() || !whatsapp.trim()) {
      setError('Please complete all required fields before posting.');
      return;
    }

    onSubmit({
      type,
      businessName,
      title,
      category,
      description,
      whatsapp,
      expiryDays,
    });

    // Reset form
    setBusinessName('');
    setTitle('');
    setDescription('');
    setWhatsapp('');
    setExpiryDays(14);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opportunity-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-blue-700" />
            <h2
              id="opportunity-modal-title"
              className="text-lg font-extrabold tracking-tight text-slate-900"
            >
              Post an Opportunity
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800">
              {error}
            </div>
          )}

          {/* Type selector */}
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Opportunity Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {OPP_TYPES.map((t) => {
                const selected = type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      selected
                        ? t === 'Looking For'
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : t === 'Offering'
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-purple-600 bg-purple-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="opp-business"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Business Name *
              </label>
              <input
                id="opp-business"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Karoo Roast & Bakery"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="opp-category"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Category
              </label>
              <select
                id="opp-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="opp-title" className="mb-1 block text-xs font-bold text-slate-700">
              Headline / Title *
            </label>
            <input
              id="opp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Seeking reliable electrical contractor for office upgrade"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="opp-description"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              Short Description *
            </label>
            <textarea
              id="opp-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share key details, timeline, or suburb so the right Kimberley business can respond quickly..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="opp-whatsapp"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                WhatsApp Number *
              </label>
              <input
                id="opp-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="082 364 6800"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="opp-expiry"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Expires In
              </label>
              <select
                id="opp-expiry"
                value={expiryDays}
                onChange={(e) => setExpiryDays(Number(e.target.value) as 7 | 14 | 30)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                {EXPIRY_OPTIONS.map((days) => (
                  <option key={days} value={days}>
                    {days} Days
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
            >
              Post Opportunity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

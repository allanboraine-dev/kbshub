'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SEED_BUSINESSES, SEED_OPPORTUNITIES, SEED_SPONSORS } from '@/data/seed';
import type {
  Business,
  CreateOpportunityInput,
  Opportunity,
  Sponsor,
  SubmitBusinessInput,
  ToastMessage,
} from '@/lib/types';
import { addDaysIsoDate, formatSADisplayPhone, generateSlug } from '@/lib/utils';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

const STORAGE_KEYS = {
  businesses: 'kbs_connect_hub_businesses_v2',
  opportunities: 'kbs_connect_hub_opportunities_v2',
  sponsors: 'kbs_connect_hub_sponsors_v2',
} as const;

interface AppStoreContextValue {
  businesses: Business[];
  opportunities: Opportunity[];
  sponsors: Sponsor[];
  hydrated: boolean;
  pendingCount: number;
  totalWhatsappClicks: number;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  submitBusiness: (input: SubmitBusinessInput) => Business;
  approveBusiness: (id: string) => void;
  rejectBusiness: (id: string) => void;
  deleteBusiness: (id: string) => void;
  toggleFeatured: (id: string) => void;
  requestFeatured: (id: string) => void;
  incrementWhatsappClicks: (id: string) => void;
  createOpportunity: (input: CreateOpportunityInput) => Opportunity;
  deleteOpportunity: (id: string) => void;
  toggleSponsorActive: (id: string) => void;
  updateSponsor: (id: string, patch: Partial<Pick<Sponsor, 'sponsorName' | 'label' | 'ctaText' | 'ctaUrl'>>) => void;
  resetDemoData: () => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>(SEED_BUSINESSES);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(SEED_OPPORTUNITIES);
  const [sponsors, setSponsors] = useState<Sponsor[]>(SEED_SPONSORS);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Hydrate cleanly on client only to prevent SSR hydration mismatches
  useEffect(() => {
    const rawBusinesses = safeReadStorage<Business[]>(STORAGE_KEYS.businesses, SEED_BUSINESSES);
    const seedById = new Map(SEED_BUSINESSES.map((b) => [b.id, b]));
    const storedBusinesses = rawBusinesses.map((biz) => {
      const seedMatch = seedById.get(biz.id);
      if (!seedMatch) return biz;
      const patch: Partial<Business> = {};
      if (!biz.bannerUrl && seedMatch.bannerUrl) patch.bannerUrl = seedMatch.bannerUrl;
      if (!biz.logoUrl && seedMatch.logoUrl) patch.logoUrl = seedMatch.logoUrl;
      return Object.keys(patch).length > 0 ? { ...biz, ...patch } : biz;
    });
    const storedOpportunities = safeReadStorage<Opportunity[]>(
      STORAGE_KEYS.opportunities,
      SEED_OPPORTUNITIES
    );
    const storedSponsors = safeReadStorage<Sponsor[]>(STORAGE_KEYS.sponsors, SEED_SPONSORS);

    setBusinesses(storedBusinesses);
    setOpportunities(storedOpportunities);
    setSponsors(storedSponsors);
    setHydrated(true);
  }, []);

  // Persist updates to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.businesses, JSON.stringify(businesses));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [businesses, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.opportunities, JSON.stringify(opportunities));
    } catch {
      // Ignore storage quota errors
    }
  }, [opportunities, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.sponsors, JSON.stringify(sponsors));
    } catch {
      // Ignore storage quota errors
    }
  }, [sponsors, hydrated]);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const submitBusiness = useCallback(
    (input: SubmitBusinessInput): Business => {
      const baseSlug = generateSlug(input.name) || 'kimberley-business';
      const existingSlugs = new Set(businesses.map((b) => b.slug));
      let uniqueSlug = baseSlug;
      let counter = 2;
      while (existingSlugs.has(uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter += 1;
      }

      const newBusiness: Business = {
        id: `biz-${Date.now()}`,
        slug: uniqueSlug,
        name: input.name.trim(),
        ownerName: input.ownerName.trim(),
        category: input.category,
        suburb: input.suburb,
        whatsapp: formatSADisplayPhone(input.whatsapp),
        phone: formatSADisplayPhone(input.phone || input.whatsapp),
        tagline: input.tagline.trim(),
        description: input.description.trim(),
        services: input.services.length > 0 ? input.services : [input.category],
        hours: input.hours.trim() || 'Mon–Fri 08:00–17:00',
        address: input.address.trim() || `${input.suburb}, Kimberley`,
        website: input.website?.trim() || undefined,
        accentColor: input.accentColor || '#1D4ED8',
        status: 'pending',
        isFeatured: false,
        featuredRequested: Boolean(input.featuredRequested),
        whatsappClicks: 0,
        createdAt: new Date().toISOString(),
      };

      setBusinesses((prev) => [newBusiness, ...prev]);
      showToast('Business submitted for KBS Admin review!', 'success');
      return newBusiness;
    },
    [businesses, showToast]
  );

  const approveBusiness = useCallback(
    (id: string) => {
      setBusinesses((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'approved' } : b))
      );
      showToast('Business approved & live in the directory!', 'success');
    },
    [showToast]
  );

  const rejectBusiness = useCallback(
    (id: string) => {
      setBusinesses((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'rejected', isFeatured: false } : b))
      );
      showToast('Listing rejected and removed from queue.', 'warning');
    },
    [showToast]
  );

  const deleteBusiness = useCallback(
    (id: string) => {
      setBusinesses((prev) => prev.filter((b) => b.id !== id));
      showToast('Business listing removed.', 'info');
    },
    [showToast]
  );

  const toggleFeatured = useCallback(
    (id: string) => {
      const target = businesses.find((b) => b.id === id);
      if (!target) return;
      const nextFeatured = !target.isFeatured;
      setBusinesses((prev) =>
        prev.map((b) => {
          if (b.id !== id) return b;
          return {
            ...b,
            isFeatured: nextFeatured,
            featuredRequested: nextFeatured ? false : b.featuredRequested,
            featuredUntil: nextFeatured ? addDaysIsoDate(30) : undefined,
          };
        })
      );
      showToast(
        nextFeatured
          ? 'Promoted to Business of the Month Spotlight!'
          : 'Removed from Spotlight Carousel.',
        nextFeatured ? 'success' : 'info'
      );
    },
    [businesses, showToast]
  );

  const requestFeatured = useCallback(
    (id: string) => {
      setBusinesses((prev) =>
        prev.map((b) => (b.id === id ? { ...b, featuredRequested: true } : b))
      );
      showToast('Spotlight upgrade requested — opening WhatsApp!', 'success');
    },
    [showToast]
  );

  const incrementWhatsappClicks = useCallback((id: string) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === id ? { ...b, whatsappClicks: b.whatsappClicks + 1 } : b))
    );
  }, []);

  const createOpportunity = useCallback(
    (input: CreateOpportunityInput): Opportunity => {
      const expiresAt = new Date(
        Date.now() + input.expiryDays * 24 * 60 * 60 * 1000
      ).toISOString();

      const newOpp: Opportunity = {
        id: `opp-${Date.now()}`,
        type: input.type,
        businessName: input.businessName.trim(),
        title: input.title.trim(),
        category: input.category,
        description: input.description.trim(),
        whatsapp: formatSADisplayPhone(input.whatsapp),
        createdAt: new Date().toISOString(),
        expiresAt,
      };

      setOpportunities((prev) => [newOpp, ...prev]);
      showToast('Opportunity posted live to the Referral Board!', 'success');
      return newOpp;
    },
    [showToast]
  );

  const deleteOpportunity = useCallback(
    (id: string) => {
      setOpportunities((prev) => prev.filter((o) => o.id !== id));
      showToast('Opportunity removed.', 'info');
    },
    [showToast]
  );

  const toggleSponsorActive = useCallback(
    (id: string) => {
      setSponsors((prev) =>
        prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s))
      );
      showToast('Sponsor banner status updated!', 'info');
    },
    [showToast]
  );

  const updateSponsor = useCallback(
    (
      id: string,
      patch: Partial<Pick<Sponsor, 'sponsorName' | 'label' | 'ctaText' | 'ctaUrl'>>
    ) => {
      setSponsors((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
      showToast('Sponsor banner saved!', 'success');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setBusinesses(SEED_BUSINESSES);
    setOpportunities(SEED_OPPORTUNITIES);
    setSponsors(SEED_SPONSORS);
    try {
      window.localStorage.setItem(STORAGE_KEYS.businesses, JSON.stringify(SEED_BUSINESSES));
      window.localStorage.setItem(STORAGE_KEYS.opportunities, JSON.stringify(SEED_OPPORTUNITIES));
      window.localStorage.setItem(STORAGE_KEYS.sponsors, JSON.stringify(SEED_SPONSORS));
    } catch {
      // Ignore storage errors
    }
    showToast('Demo data reset to original Kimberley seed state.', 'info');
  }, [showToast]);

  const pendingCount = businesses.filter((b) => b.status === 'pending').length;
  const totalWhatsappClicks = businesses.reduce((sum, b) => sum + b.whatsappClicks, 0);

  return (
    <AppStoreContext.Provider
      value={{
        businesses,
        opportunities,
        sponsors,
        hydrated,
        pendingCount,
        totalWhatsappClicks,
        showToast,
        submitBusiness,
        approveBusiness,
        rejectBusiness,
        deleteBusiness,
        toggleFeatured,
        requestFeatured,
        incrementWhatsappClicks,
        createOpportunity,
        deleteOpportunity,
        toggleSponsorActive,
        updateSponsor,
        resetDemoData,
      }}
    >
      {children}

      {/* Global Toast Notification Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-20 right-4 z-50 flex flex-col gap-2 md:bottom-6 md:right-6"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex max-w-sm items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"
          >
            {toast.type === 'success' && (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            )}
            {toast.type === 'info' && <Info className="h-4 w-4 shrink-0 text-blue-400" />}
            {toast.type === 'warning' && (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            )}
            <span className="leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="ml-1 rounded-md p-0.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </AppStoreContext.Provider>
  );
}

export function useAppStore(): AppStoreContextValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside <AppStoreProvider>');
  }
  return ctx;
}

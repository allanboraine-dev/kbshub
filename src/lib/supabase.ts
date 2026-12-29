import type {
  Business,
  CreateOpportunityInput,
  Opportunity,
  Sponsor,
  SubmitBusinessInput,
} from './types';

/**
 * Supabase-Ready Service Interface & Client Stub
 * ----------------------------------------------
 * To switch from the localStorage demo store to live Supabase:
 * 1. Install `@supabase/supabase-js`
 * 2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`
 * 3. Run `/supabase/schema.sql` in the Supabase SQL Editor
 * 4. Uncomment `createClient(...)` below and wire `AppStoreContext` to `supabaseDataService`
 */

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export interface KbsDataService {
  fetchBusinesses(): Promise<Business[]>;
  submitBusiness(input: SubmitBusinessInput): Promise<Business>;
  updateBusinessStatus(id: string, status: Business['status']): Promise<void>;
  toggleFeatured(id: string, isFeatured: boolean, featuredUntil?: string): Promise<void>;
  incrementWhatsappClicks(id: string): Promise<void>;
  deleteBusiness(id: string): Promise<void>;
  fetchOpportunities(): Promise<Opportunity[]>;
  createOpportunity(input: CreateOpportunityInput): Promise<Opportunity>;
  fetchSponsors(): Promise<Sponsor[]>;
  updateSponsor(id: string, patch: Partial<Sponsor>): Promise<void>;
}

/**
 * Placeholder configuration exported for clean drop-in activation later.
 */
export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
  tables: {
    businesses: 'businesses',
    opportunities: 'opportunities',
    sponsors: 'sponsors',
  },
  rpcs: {
    incrementWhatsappClicks: 'increment_whatsapp_clicks',
  },
} as const;

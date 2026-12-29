export const CATEGORIES = [
  'Health & Medical',
  'Trades & Construction',
  'Tech & Media',
  'Hospitality & Food',
  'Motor & Transport',
  'Professional Services',
  'Retail & Lifestyle',
] as const;

export type BusinessCategory = (typeof CATEGORIES)[number];

export const SUBURBS = [
  'Herlear',
  'Monument Heights',
  'Hadison Park',
  'Beaconsfield',
  'CBD',
  'Royldene',
  'New Park',
] as const;

export type KimberleySuburb = (typeof SUBURBS)[number];

export type BusinessStatus = 'approved' | 'pending' | 'rejected';

export interface Business {
  id: string;
  slug: string;
  name: string;
  ownerName: string;
  category: BusinessCategory;
  suburb: KimberleySuburb;
  whatsapp: string;
  phone: string;
  tagline: string;
  description: string;
  services: string[];
  hours: string;
  address: string;
  website?: string;
  accentColor: string;
  logoUrl?: string;
  bannerUrl?: string;
  status: BusinessStatus;
  isFeatured: boolean;
  featuredRequested?: boolean;
  featuredUntil?: string;
  whatsappClicks: number;
  partnerBadge?: string;
  createdAt: string;
}

export type OpportunityType = 'Looking For' | 'Offering' | 'Collaboration';

export interface Opportunity {
  id: string;
  type: OpportunityType;
  businessName: string;
  title: string;
  category: BusinessCategory;
  description: string;
  whatsapp: string;
  createdAt: string;
  expiresAt: string;
}

export interface Sponsor {
  id: string;
  category: BusinessCategory;
  sponsorName: string;
  label: string;
  ctaText: string;
  ctaUrl: string;
  accentColor: string;
  isActive: boolean;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

export interface SubmitBusinessInput {
  name: string;
  ownerName: string;
  category: BusinessCategory;
  suburb: KimberleySuburb;
  whatsapp: string;
  phone: string;
  tagline: string;
  description: string;
  services: string[];
  hours: string;
  address: string;
  website?: string;
  accentColor: string;
  featuredRequested?: boolean;
}

export interface CreateOpportunityInput {
  type: OpportunityType;
  businessName: string;
  title: string;
  category: BusinessCategory;
  description: string;
  whatsapp: string;
  expiryDays: 7 | 14 | 30;
}

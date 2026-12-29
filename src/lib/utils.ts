import type { Business } from './types';

/**
 * Normalizes South African phone numbers into international `27XXXXXXXXX` digits
 * suitable for `https://wa.me/`.
 */
export function normalizeSANumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('27') && digits.length >= 11) {
    return digits.slice(0, 11);
  }
  if (digits.startsWith('0') && digits.length >= 10) {
    return `27${digits.slice(1, 10)}`;
  }
  if (digits.length === 9) {
    return `27${digits}`;
  }
  return digits;
}

/**
 * Formats a South African phone number cleanly for display, e.g. "+27 82 364 6800".
 */
export function formatSADisplayPhone(raw: string): string {
  const norm = normalizeSANumber(raw);
  if (norm.startsWith('27') && norm.length === 11) {
    return `+27 ${norm.slice(2, 4)} ${norm.slice(4, 7)} ${norm.slice(7, 11)}`;
  }
  return raw.trim();
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for a business listing.
 */
export function buildBusinessWhatsAppUrl(businessName: string, whatsapp: string): string {
  const digits = normalizeSANumber(whatsapp);
  const message = `Hi ${businessName}, I found you on the KBS Connect Hub!`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp click-to-chat URL for responding to a referral board opportunity.
 */
export function buildOpportunityWhatsAppUrl(
  businessName: string,
  title: string,
  whatsapp: string
): string {
  const digits = normalizeSANumber(whatsapp);
  const message = `Hi ${businessName}, I'm reaching out about your opportunity on the KBS Connect Hub Referral Board: "${title}"`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const SPOTLIGHT_SLOT_PRICE = 400; // R400 / month per Business of the Month slot
export const KBS_ADMIN_WHATSAPP = '+27 82 364 6800'; // Official KBS / BSM Partner WhatsApp

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for requesting a Business of the Month upgrade.
 */
export function buildSpotlightUpgradeWhatsAppUrl(
  businessName: string,
  ownerName: string,
  suburb?: string
): string {
  const digits = normalizeSANumber(KBS_ADMIN_WHATSAPP);
  const locationPart = suburb ? ` (${suburb})` : '';
  const message = `Hi KBS/BSM Admin, I'd like to upgrade *${businessName}*${locationPart} to a Business of the Month Spotlight slot (R${SPOTLIGHT_SLOT_PRICE}/month). Contact: ${ownerName}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp group-share URL with formatted preview text.
 */
export function buildWhatsAppShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a tel: link from any phone string.
 */
export function buildTelUrl(phone: string): string {
  const digits = normalizeSANumber(phone);
  return digits ? `tel:+${digits}` : `tel:${phone.replace(/\s+/g, '')}`;
}

/**
 * Converts a business name into a clean URL slug.
 */
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(pty\)\s*ltd/gi, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

/**
 * Returns 1–2 uppercase initials from a business name.
 */
export function getInitials(name: string): string {
  const cleaned = name.replace(/\(Pty\)\s*Ltd/gi, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'KB';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

/**
 * Formats an ISO date string nicely without locale hydration mismatches.
 */
export function formatShortDate(iso: string): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/**
 * Computes human-readable expiry label from an ISO timestamp.
 */
export function getExpiryLabel(expiresAtIso: string): { label: string; urgent: boolean; expired: boolean } {
  const now = Date.now();
  const target = new Date(expiresAtIso).getTime();
  if (Number.isNaN(target)) {
    return { label: 'Active', urgent: false, expired: false };
  }
  const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return { label: 'Expired', urgent: true, expired: true };
  if (diffDays === 1) return { label: '1 day left', urgent: true, expired: false };
  if (diffDays <= 3) return { label: `${diffDays} days left`, urgent: true, expired: false };
  return { label: `${diffDays} days left`, urgent: false, expired: false };
}

/**
 * Adds N days from now and returns an ISO date string (YYYY-MM-DD).
 */
export function addDaysIsoDate(days: number): string {
  const date = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return date.toISOString().split('T')[0];
}

/**
 * Escapes a single CSV field.
 */
function escapeCsvField(value: string | number | boolean): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Exports all businesses to a real downloadable CSV file (`kbs-connect-hub-leads.csv`).
 */
export function exportBusinessesToCsv(businesses: Business[]): void {
  const headers = [
    'Name',
    'Owner',
    'Category',
    'Suburb',
    'WhatsApp',
    'Phone',
    'Status',
    'Featured',
    'Featured Until',
    'WhatsApp Clicks',
  ];
  const rows = businesses.map((b) =>
    [
      b.name,
      b.ownerName,
      b.category,
      b.suburb,
      b.whatsapp,
      b.phone,
      b.status,
      b.isFeatured ? 'Yes' : 'No',
      b.featuredUntil ?? '',
      b.whatsappClicks,
    ]
      .map(escapeCsvField)
      .join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'kbs-connect-hub-leads.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Simple currency formatter for South African Rand.
 */
export function formatZAR(amount: number): string {
  return `R${amount.toLocaleString('en-ZA')}`;
}

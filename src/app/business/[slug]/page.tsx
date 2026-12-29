'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Star,
} from 'lucide-react';
import { useAppStore } from '@/context/AppStoreContext';
import {
  buildBusinessWhatsAppUrl,
  buildSpotlightUpgradeWhatsAppUrl,
  buildTelUrl,
  buildWhatsAppShareUrl,
  SPOTLIGHT_SLOT_PRICE,
} from '@/lib/utils';
import { BusinessAvatar, SafeBanner } from '@/components/BusinessAvatar';
import { BusinessCard } from '@/components/BusinessCard';

export default function BusinessDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const { businesses, incrementWhatsappClicks, requestFeatured, showToast } = useAppStore();

  const business = businesses.find((b) => b.slug === slug);

  if (!business) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Business not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This listing may have been removed or is not yet live in the directory.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>
      </div>
    );
  }

  const related = businesses
    .filter(
      (b) =>
        b.status === 'approved' &&
        b.category === business.category &&
        b.id !== business.id
    )
    .slice(0, 3);

  const whatsappUrl = buildBusinessWhatsAppUrl(business.name, business.whatsapp);
  const telUrl = buildTelUrl(business.phone);
  const upgradeWhatsappUrl = buildSpotlightUpgradeWhatsAppUrl(
    business.name,
    business.ownerName,
    business.suburb
  );

  const handleUpgradeClick = () => {
    requestFeatured(business.id);
  };

  const handleShareToGroup = () => {
    const pageUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/business/${business.slug}`
        : `https://kbsconnecthub.co.za/business/${business.slug}`;

    const shareText = `Check out *${business.name}* (${business.category}, ${business.suburb}) on the KBS Connect Hub!\n${business.tagline}\n${pageUrl}`;

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(pageUrl).catch(() => {});
    }
    showToast('Copied share link! Opening WhatsApp...', 'success');

    if (typeof window !== 'undefined') {
      window.open(buildWhatsAppShareUrl(shareText), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-slate-600 transition hover:bg-slate-200/70 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Directory
        </Link>
        <span>/</span>
        <span className="truncate text-slate-400">{business.category}</span>
        <span>/</span>
        <span className="truncate text-slate-800">{business.name}</span>
      </div>

      {/* Hero Banner */}
      <div className="relative">
        <SafeBanner
          src={business.bannerUrl}
          alt={`${business.name} cover`}
          accentColor={business.accentColor}
          category={business.category}
          variant="hero"
        >
          <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center gap-2">
            {business.status === 'approved' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-md">
                <BadgeCheck className="h-3.5 w-3.5" />
                KBS Verified
              </span>
            )}
            {business.isFeatured && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                <Star className="h-3.5 w-3.5 fill-white" />
                Featured by BSM
              </span>
            )}
            {business.partnerBadge && (
              <span className="inline-flex items-center rounded-full bg-slate-900/85 px-3 py-1 text-xs font-bold text-blue-200 ring-1 ring-white/20 backdrop-blur-sm">
                {business.partnerBadge}
              </span>
            )}
          </div>
        </SafeBanner>

        {/* Overlapping Logo */}
        <div className="relative -mt-10 ml-5 flex items-end gap-4 sm:-mt-12 sm:ml-8">
          <BusinessAvatar
            name={business.name}
            src={business.logoUrl}
            accentColor={business.accentColor}
            size="lg"
          />
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Details Column */}
        <div className="space-y-6 lg:col-span-8">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {business.name}
            </h1>
            <p className="mt-1.5 text-base font-medium text-slate-600">{business.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                {business.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-slate-500" />
                {business.suburb}, Kimberley
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Owner: {business.ownerName}
              </span>
            </div>
          </div>

          {/* About */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-extrabold tracking-tight text-slate-900">
              About {business.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {business.description}
            </p>
          </section>

          {/* Services Offered */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-extrabold tracking-tight text-slate-900">
              Services Offered
            </h2>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {business.services.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  {service}
                </span>
              ))}
            </div>
          </section>

          {/* Trading Hours & Address */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Clock className="h-4 w-4 text-blue-700" />
                Trading Hours
              </div>
              <p className="mt-2 text-sm text-slate-600">{business.hours}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <MapPin className="h-4 w-4 text-blue-700" />
                Address / Service Area
              </div>
              <p className="mt-2 text-sm text-slate-600">{business.address}</p>
            </div>
          </section>
        </div>

        {/* Right Sticky Action Card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Connect Directly</h2>
              <p className="mt-1 text-xs text-slate-500">
                Skip buried group chats — reach {business.ownerName} straight on WhatsApp or phone.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  incrementWhatsappClicks(business.id);
                  showToast(`Opening WhatsApp chat with ${business.name}`, 'success');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>

              <a
                href={telUrl}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                <Phone className="h-4 w-4" />
                Call {business.phone}
              </a>

              <button
                type="button"
                onClick={handleShareToGroup}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
              >
                <Share2 className="h-4 w-4" />
                Share to WhatsApp Group
              </button>

              {business.website && (
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Visit Website
                </a>
              )}
            </div>

            <div className="border-t border-slate-100 pt-4 text-center">
              <p className="text-[11px] font-medium text-slate-500">
                <strong className="font-bold text-slate-800">{business.whatsappClicks}</strong>{' '}
                WhatsApp connections tracked via KBS Hub
              </p>
            </div>

            {!business.isFeatured && (
              <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    Own this business?
                  </span>
                  {business.featuredRequested && (
                    <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                      Requested
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  Pin your listing in the hero <strong>Business of the Month</strong> Spotlight and
                  top of the directory.
                </p>
                <a
                  href={upgradeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleUpgradeClick}
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-400"
                >
                  <Star className="h-3.5 w-3.5 fill-slate-950" />
                  Upgrade to Spotlight — R{SPOTLIGHT_SLOT_PRICE}/mo
                </a>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Related Businesses */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
              More in {business.category}
            </h2>
            <Link href="/" className="text-xs font-bold text-blue-700 hover:underline">
              Browse all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <BusinessCard key={item.id} business={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  Clock,
  Phone,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fetchProviderServices } from '../lib/firestoreService';
import { getCategoryName, getGovernorateLabel } from '../lib/categoryTranslations';
import { formatProviderLocation } from '../lib/worldLocations';
import { ServiceListing } from '../types';

import { ServiceIcon } from './ServiceIcon';

export function ProviderProfileView() {
  const { selectedProviderId, providers, services, navigate, lang, t } = useApp();
  const provider = providers.find((p) => p.id === selectedProviderId) || null;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const [providerServices, setProviderServices] = useState<ServiceListing[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!provider) return;
    const localMatches = services.filter((s) => s.providerId === provider.id);
    if (localMatches.length > 0) {
      setProviderServices(localMatches);
      return;
    }
    setLoading(true);
    fetchProviderServices(provider.id, true)
      .then((res) => setProviderServices(res))
      .catch(() => setProviderServices([]))
      .finally(() => setLoading(false));
  }, [provider, services]);

  if (!provider) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 space-y-6">
        <button
          type="button"
          onClick={() => navigate('providers')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B1E3D] cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.backToProviders}</span>
        </button>
        <div className="rounded-2xl border border-[#E6EAF0] bg-white p-8 text-center">
          <h1 className="font-display text-xl font-bold text-[#0B1E3D]">
            {t.providerUnavailable}
          </h1>
        </div>
      </div>
    );
  }

  const categoryLabel = getCategoryName(provider.categoryId, provider.categoryName, lang);
  const govLabel = getGovernorateLabel(provider.governorateId, provider.governorateName, lang);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-10 space-y-6 pb-20">
      <button
        type="button"
        onClick={() => navigate('providers')}
        className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#475569] hover:text-[#0B1E3D] cursor-pointer"
      >
        <BackArrow className="w-4 h-4" />
        <span>{t.backToProviders}</span>
      </button>

      <section className="bg-white border border-[#E6EAF0] rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-[#E6EAF0] pb-6">
          {provider.logoUrl ? (
            <img
              src={provider.logoUrl}
              alt={provider.displayName}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-cover border border-[#E6EAF0] shrink-0"
            />
          ) : (
            <ServiceIcon categoryId={provider.categoryId} size="lg" />
          )}
          <div className="space-y-1 flex-1 min-w-0">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D] flex items-center gap-2 flex-wrap">
              <span>{provider.displayName}</span>
              {provider.verificationStatus === 'approved' && (
                <BadgeCheck className="w-5 h-5 text-[#6D28D9] shrink-0" />
              )}
            </h1>
            <p className="text-sm text-[#64748B]">
              {categoryLabel} · {formatProviderLocation(govLabel, provider.delegation)}
            </p>
          </div>
          {provider.phonePublic && (
            <a
              href={`tel:${provider.phonePublic.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0B1E3D] text-white text-sm font-medium hover:bg-[#132B52] transition-colors shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr" className="tabular-nums">
                {provider.phonePublic}
              </span>
            </a>
          )}
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-base font-bold text-[#0B1E3D]">
            {t.aboutActivity}
          </h2>
          <p className="text-sm md:text-base text-[#334155] leading-relaxed whitespace-pre-line">
            {provider.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#F6F8FB] p-4 space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
              <MapPin className="w-4 h-4 text-[#6D28D9]" />
              <span>{t.locationAddress}</span>
            </span>
            <p className="text-sm font-medium text-[#0B1E3D]">
              {formatProviderLocation(govLabel, provider.delegation)}
            </p>
            {provider.addressPublic && (
              <p className="text-xs text-[#475569]">{provider.addressPublic}</p>
            )}
          </div>

          {provider.workingHours && (
            <div className="rounded-xl bg-[#F6F8FB] p-4 space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                <Clock className="w-4 h-4 text-[#6D28D9]" />
                <span>{t.workingHoursLabel}</span>
              </span>
              <p className="text-sm font-medium text-[#0B1E3D]">{provider.workingHours}</p>
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0B1E3D]">
          {t.publishedServices} ({providerServices.length})
        </h2>
        {loading ? (
          <div className="h-28 rounded-2xl bg-[#F6F8FB] animate-pulse" />
        ) : providerServices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {providerServices.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => navigate('service-detail', { serviceId: svc.id })}
                className={`p-5 rounded-2xl bg-white border border-[#E6EAF0] hover:border-[#6D28D9]/50 transition-all space-y-2 cursor-pointer ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                <div className="text-xs text-[#6D28D9] font-medium">
                  {getCategoryName(svc.categoryId, svc.categoryName, lang)}
                </div>
                <h3 className="font-display font-bold text-base text-[#0B1E3D]">{svc.title}</h3>
                <p className="text-sm text-[#475569] line-clamp-2">{svc.description}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0B1E3D] pt-1">
                  <span>{t.viewDetails}</span>
                  <ForwardArrow className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#64748B] bg-[#F6F8FB] rounded-2xl p-6 text-center">
            {t.noServicesYet}
          </p>
        )}
      </section>
    </div>
  );
}

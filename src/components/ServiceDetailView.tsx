import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  MapPin,
  Clock,
  Phone,
  Building2,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryName, getGovernorateLabel } from '../lib/categoryTranslations';
import { formatProviderLocation } from '../lib/worldLocations';

import { ServiceIcon } from './ServiceIcon';

export function ServiceDetailView() {
  const { selectedServiceId, services, providers, navigate, lang, t } = useApp();

  const service = services.find((s) => s.id === selectedServiceId) || null;
  const provider = service ? providers.find((p) => p.id === service.providerId) || null : null;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 space-y-6">
        <button
          type="button"
          onClick={() => navigate('services')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B1E3D] cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.backToSearch}</span>
        </button>
        <div className="rounded-2xl border border-[#E6EAF0] bg-white p-8 text-center space-y-3">
          <h1 className="font-display text-xl font-bold text-[#0B1E3D]">
            {t.serviceUnavailable}
          </h1>
          <p className="text-sm text-[#64748B]">
            {t.serviceRemovedHint}
          </p>
        </div>
      </div>
    );
  }

  const contactPhone = service.contactPhone || provider?.phonePublic || '';
  const address = service.address || provider?.addressPublic || '';
  const workingHours = service.workingHours || provider?.workingHours || '';
  const categoryLabel = getCategoryName(service.categoryId, service.categoryName, lang);
  const govLabel = getGovernorateLabel(service.governorateId, service.governorateName, lang);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-10 space-y-6 pb-20">
      <button
        type="button"
        onClick={() => navigate('services')}
        className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#475569] hover:text-[#0B1E3D] cursor-pointer"
      >
        <BackArrow className="w-4 h-4" />
        <span>{t.backToServices}</span>
      </button>

      <article className="bg-white border border-[#E6EAF0] rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-4 border-b border-[#E6EAF0] pb-6">
          <ServiceIcon categoryId={service.categoryId} size="lg" />
          <div className="space-y-2 min-w-0 flex-1">
            <div className="text-xs md:text-sm text-[#64748B] flex items-center gap-2 flex-wrap">
              <span className="text-[#6D28D9] font-semibold">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{formatProviderLocation(govLabel, service.delegation)}</span>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D]">
              {service.title}
            </h1>
            {service.priceHint && (
              <p className="text-sm font-semibold text-[#0B1E3D] tabular-nums">
                {t.estimatedPrice}: {service.priceHint}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-display text-base font-bold text-[#0B1E3D]">
            {t.serviceDescription}
          </h2>
          <p className="text-sm md:text-base text-[#334155] leading-relaxed whitespace-pre-line">
            {service.description}
          </p>
        </div>

        {service.keywords && service.keywords.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-display text-sm font-bold text-[#0B1E3D]">
              {t.keywordsLabel}
            </h2>
            <p className="text-xs md:text-sm text-[#64748B]">
              {service.keywords.join(' · ')}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl bg-[#F6F8FB] p-4 space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
              <MapPin className="w-4 h-4 text-[#6D28D9]" />
              <span>{t.locationAddress}</span>
            </span>
            <p className="text-sm font-medium text-[#0B1E3D]">
              {formatProviderLocation(govLabel, service.delegation)}
            </p>
            {address && <p className="text-xs text-[#475569]">{address}</p>}
          </div>

          {workingHours && (
            <div className="rounded-xl bg-[#F6F8FB] p-4 space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                <Clock className="w-4 h-4 text-[#6D28D9]" />
                <span>{t.workingHoursLabel}</span>
              </span>
              <p className="text-sm font-medium text-[#0B1E3D]">{workingHours}</p>
            </div>
          )}
        </div>

        {/* Provider Box */}
        <div className="rounded-2xl border border-[#E6EAF0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-[#0B1E3D] text-white flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="font-display font-bold text-base text-[#0B1E3D] truncate flex items-center gap-1.5">
                <span>{service.providerName}</span>
                {service.providerVerified && (
                  <BadgeCheck className="w-4 h-4 text-[#6D28D9] shrink-0" />
                )}
              </p>
              <p className="text-xs text-[#64748B]">
                {service.providerVerified ? t.verifiedProvider : t.pendingReview}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {provider && (
              <button
                type="button"
                onClick={() => navigate('provider-detail', { providerId: provider.id })}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#E6EAF0] bg-white text-[#0B1E3D] text-sm font-medium hover:border-[#0B1E3D]/40 transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{t.providerProfileBtn}</span>
              </button>
            )}
            {contactPhone && (
              <a
                href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#0B1E3D] text-white text-sm font-medium hover:bg-[#132B52] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr" className="tabular-nums">
                  {contactPhone}
                </span>
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

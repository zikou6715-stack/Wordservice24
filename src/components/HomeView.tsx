import { useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, Search, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GROUP_DEFINITIONS } from '../data/defaultCategories';
import { LANGUAGE_OPTIONS } from '../lib/i18n';
import { getCategoryName } from '../lib/categoryTranslations';
import { ServiceIcon } from './ServiceIcon';

const HERO_IMAGE = '/src/assets/images/tunis_hero_banner_1797786777538.jpg';
const GLOBAL_IMAGE = '/src/assets/images/tunisia_coastal_region_1797786776903.jpg';
const PROVIDER_IMAGE = '/src/assets/images/tunisia_services_craft_1797786774256.jpg';

export function HomeView() {
  const { navigate, lang, setLang, t } = useApp();
  const [heroImgError, setHeroImgError] = useState(false);
  const [globalImgError, setGlobalImgError] = useState(false);
  const [providerImgError, setProviderImgError] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative min-h-[72svh] md:min-h-[76svh] flex items-center justify-center bg-[#0B1E3D] px-4 md:px-6 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          {!heroImgError && (
            <img
              src={HERO_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover opacity-30"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#071327]/75 via-[#0B1E3D]/80 to-[#071327]/95" />
        </div>

        <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center justify-center text-center space-y-7 md:space-y-8">
          {/* Quick Language Switcher */}
          <div
            role="group"
            aria-label={t.settingsLanguage}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/15"
          >
            <span className="px-2 text-sky-200 flex items-center" aria-hidden="true">
              <Globe className="w-4 h-4" />
            </span>
            {LANGUAGE_OPTIONS.map((option) => {
              const selected = lang === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setLang(option.id)}
                  aria-pressed={selected}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-white text-[#0B1E3D] shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {option.native}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-bold text-white leading-[1.2] tracking-tight">
              {t.homeTitle}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-200/90 leading-relaxed max-w-xl mx-auto">
              {t.homeSubtitle}
            </p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-xl mx-auto">
            <button
              type="button"
              onClick={() => navigate('services')}
              className="group w-full min-h-[68px] sm:min-h-[74px] px-5 py-4 rounded-2xl bg-white text-[#0B1E3D] shadow-xl shadow-[#071327]/35 hover:bg-[#F6F8FB] transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer active:scale-[0.985]"
            >
              <span className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <Search className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-base font-bold text-[#0B1E3D] whitespace-nowrap">
                {t.homeSearchBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('account')}
              className="group w-full min-h-[68px] sm:min-h-[74px] px-5 py-4 rounded-2xl bg-[#6D28D9] text-white shadow-xl shadow-[#071327]/35 hover:bg-[#5B21B6] transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer active:scale-[0.985]"
            >
              <span className="w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0">
                <UserPlus className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-base font-bold text-white leading-snug">
                {t.homeCreateAccountBtn}
              </span>
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-300/85 tabular-nums tracking-wide">
            {t.homeCoverage}
          </p>
        </div>
      </section>

      {/* 2. Colorful Service Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D]">
              {t.homeBrowseGroupsTitle}
            </h2>
            <p className="text-sm md:text-base text-[#64748B]">
              {t.homeBrowseGroupsSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:text-[#5B21B6] transition-colors cursor-pointer shrink-0"
          >
            <span>{t.searchAllServices}</span>
            <ArrowIcon className="w-4 h-4 shrink-0" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-4">
          {GROUP_DEFINITIONS.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => navigate('services', { filters: { categoryId: group.id } })}
              className={`group p-4 md:p-5 rounded-2xl bg-white border border-[#E6EAF0] hover:border-[#CBD5E1] hover:shadow-md hover:shadow-[#0B1E3D]/[0.05] transition-all duration-200 flex items-center justify-between gap-3.5 cursor-pointer active:scale-[0.99] ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}
            >
              <span className="flex items-center gap-3.5 min-w-0 flex-1">
                <ServiceIcon categoryId={group.id} iconKey={group.iconKey} size="lg" />
                <span className="font-display font-bold text-sm md:text-base text-[#0B1E3D] group-hover:text-[#6D28D9] transition-colors leading-snug">
                  {getCategoryName(group.id, group.label, lang)}
                </span>
              </span>
              <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#6D28D9] shrink-0 transition-transform" />
            </button>
          ))}
        </div>
      </section>

      {/* 3. Visual Spotlight Split */}
      <section className="bg-[#F6F8FB] border-t border-[#E6EAF0]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-stretch">
            {/* Global Search Card */}
            <article className="relative rounded-3xl overflow-hidden bg-[#0B1E3D] min-h-[280px] flex flex-col justify-end p-6 md:p-8">
              <div className="absolute inset-0" aria-hidden="true">
                {!globalImgError && (
                  <img
                    src={GLOBAL_IMAGE}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => setGlobalImgError(true)}
                    className="w-full h-full object-cover opacity-40"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/95 via-[#0B1E3D]/70 to-[#0B1E3D]/30" />
              </div>
              <div className="relative z-10 space-y-4">
                <span className="w-11 h-11 rounded-2xl bg-sky-500/20 text-sky-200 inline-flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </span>
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl md:text-2xl font-bold text-white">
                    {t.homeGlobalCardTitle}
                  </h2>
                  <p className="text-sm text-slate-200/90 leading-relaxed max-w-md">
                    {t.homeGlobalCardDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('governorates')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white text-[#0B1E3D] text-sm font-bold hover:bg-[#F6F8FB] transition-colors cursor-pointer"
                >
                  <span>{t.homeExploreDirectoryBtn}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </article>

            {/* Provider Join Card */}
            <article className="relative rounded-3xl overflow-hidden bg-[#1E1042] min-h-[280px] flex flex-col justify-end p-6 md:p-8">
              <div className="absolute inset-0" aria-hidden="true">
                {!providerImgError && (
                  <img
                    src={PROVIDER_IMAGE}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => setProviderImgError(true)}
                    className="w-full h-full object-cover opacity-40"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#160B33]/95 via-[#2E1065]/70 to-[#1E1042]/30" />
              </div>
              <div className="relative z-10 space-y-4">
                <span className="w-11 h-11 rounded-2xl bg-violet-400/20 text-violet-100 inline-flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </span>
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl md:text-2xl font-bold text-white">
                    {t.homeProviderCardTitle}
                  </h2>
                  <p className="text-sm text-slate-200/90 leading-relaxed max-w-md">
                    {t.homeProviderCardDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('account')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#6D28D9] text-white text-sm font-bold hover:bg-[#5B21B6] transition-colors cursor-pointer"
                >
                  <span>{t.homeCreateAccountBtn}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Globe, Type, UserCircle2, Search, Shield, RotateCcw, Info, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_OPTIONS } from '../lib/i18n';
import { FontScale } from '../types';

export function SettingsView() {
  const {
    lang,
    setLang,
    fontScale,
    setFontScale,
    isAdmin,
    navigate,
    resetFilters,
    notify,
    t,
  } = useApp();

  const fontOptions: { id: FontScale; label: string }[] = [
    { id: 'small', label: t.fontSmall },
    { id: 'normal', label: t.fontNormal },
    { id: 'large', label: t.fontLarge },
  ];

  const handleResetFilters = () => {
    resetFilters();
    notify(t.settingsFiltersCleared, 'success');
  };

  return (
    <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] bg-[#F6F8FB] px-4 pt-8 pb-28 md:py-12">
      <div className="w-full max-w-md mx-auto space-y-5">
        {/* Heading */}
        <div className="space-y-1 text-center">
          <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
            {t.settingsTitle}
          </h1>
          <p className="text-sm text-[#64748B]">
            {t.settingsSubtitle}
          </p>
        </div>

        {/* Language Section */}
        <section className="bg-white border border-[#E6EAF0] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </span>
            <div className="space-y-0.5">
              <h2 className="font-display font-bold text-base text-[#0B1E3D]">
                {t.settingsLanguage}
              </h2>
              <p className="text-xs text-[#64748B]">{t.settingsLanguageDesc}</p>
            </div>
          </div>

          <div className="space-y-2">
            {LANGUAGE_OPTIONS.map((option) => {
              const selected = lang === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setLang(option.id)}
                  className={`w-full min-h-[48px] px-4 rounded-xl border flex items-center justify-between text-sm font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B1E3D] border-[#0B1E3D] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#0B1E3D] hover:bg-slate-50'
                  }`}
                >
                  <span>{option.native}</span>
                  {selected && <Check className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Font Size Section */}
        <section className="bg-white border border-[#E6EAF0] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <Type className="w-5 h-5" />
            </span>
            <div className="space-y-0.5">
              <h2 className="font-display font-bold text-base text-[#0B1E3D]">
                {t.settingsFontSize}
              </h2>
              <p className="text-xs text-[#64748B]">{t.settingsFontSizeDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {fontOptions.map((option) => {
              const selected = fontScale === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFontScale(option.id)}
                  className={`min-h-[44px] px-3 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#0B1E3D] hover:bg-slate-50'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Quick Links & Data Actions */}
        <section className="bg-white border border-[#E6EAF0] rounded-3xl p-5 sm:p-6 shadow-sm space-y-2.5">
          <h2 className="font-display font-bold text-sm text-[#64748B] pb-1">
            {t.settingsQuickLinks}
          </h2>

          <button
            type="button"
            onClick={() => navigate('account')}
            className="w-full min-h-[48px] px-4 rounded-xl border border-[#E6EAF0] bg-[#F6F8FB] hover:bg-slate-100 text-sm font-semibold text-[#0B1E3D] flex items-center gap-3 transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <UserCircle2 className="w-4 h-4" />
            </span>
            <span>{t.navAccount}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('services')}
            className="w-full min-h-[48px] px-4 rounded-xl border border-[#E6EAF0] bg-[#F6F8FB] hover:bg-slate-100 text-sm font-semibold text-[#0B1E3D] flex items-center gap-3 transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" />
            </span>
            <span>{t.homeSearchBtn}</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="w-full min-h-[46px] px-4 rounded-xl border border-[#EDE9FE] bg-[#F5F3FF] hover:bg-[#EDE9FE] text-sm font-semibold text-[#6D28D9] flex items-center gap-3 transition-colors cursor-pointer"
            >
              <Shield className="w-4 h-4 shrink-0" />
              <span>{t.navAdmin}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleResetFilters}
            className="w-full min-h-[46px] px-4 rounded-xl border border-[#E6EAF0] bg-white hover:bg-slate-50 text-sm font-semibold text-[#475569] flex items-center gap-3 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>{t.settingsClearFilters}</span>
          </button>
        </section>

        {/* About App */}
        <section className="bg-white border border-[#E6EAF0] rounded-3xl p-5 sm:p-6 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-[#0B1E3D]">
            <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </span>
            <h2 className="font-display font-bold text-sm">{t.settingsAboutTitle}</h2>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            {t.settingsAboutDesc}
          </p>
          <p className="text-xs font-semibold text-[#94A3B8] pt-1">
            {t.settingsVersion}: 1.0
          </p>
        </section>
      </div>
    </div>
  );
}

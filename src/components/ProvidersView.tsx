import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  BadgeCheck,
  Briefcase,
  ArrowLeft,
  ArrowRight,
  UserPlus,
  Globe,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  GROUP_CATEGORY_PREFIX,
  groupServiceCategories,
  categoryMatchesSelection,
} from '../data/defaultCategories';
import {
  formatProviderLocation,
  getCountryLabel,
  loadCountryStates,
  loadWorldCountries,
  parseProviderCountryCode,
  sortCountriesForLanguage,
  WorldCountry,
  WorldState,
} from '../lib/worldLocations';
import {
  getCategoryName,
  getCategorySearchText,
  getGovernorateLabel,
} from '../lib/categoryTranslations';
import { FirebaseSetupNotice } from './FirebaseSetupNotice';
import { SearchableSelect, SelectOption } from './SearchableSelect';
import { ServiceIcon } from './ServiceIcon';

export function ProvidersView() {
  const {
    providers,
    categories,
    governorates,
    filters,
    loadingPublic,
    firebaseReady,
    user,
    navigate,
    lang,
    t,
  } = useApp();

  const [queryText, setQueryText] = useState(filters.query || '');
  const [categoryId, setCategoryId] = useState(filters.categoryId || '');
  const [countryCode, setCountryCode] = useState(filters.countryCode || '');
  const [governorateId, setGovernorateId] = useState(filters.governorateId || '');
  const [delegation, setDelegation] = useState(filters.delegation || '');

  const [countries, setCountries] = useState<WorldCountry[]>([]);
  const [states, setStates] = useState<WorldState[]>([]);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    let active = true;
    loadWorldCountries()
      .then((list) => {
        if (active) setCountries(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!countryCode) {
      setStates([]);
      return;
    }
    let active = true;
    loadCountryStates(countryCode, governorates, lang)
      .then((list) => {
        if (active) setStates(list);
      })
      .catch(() => {
        if (active) setStates([]);
      });
    return () => {
      active = false;
    };
  }, [countryCode, governorates, lang]);

  const sortedCountries = useMemo(
    () => sortCountriesForLanguage(countries, lang),
    [countries, lang]
  );

  const countryOptions: SelectOption[] = useMemo(
    () =>
      sortedCountries.map((c) => ({
        value: c.c,
        label: getCountryLabel(c, lang),
        prefix: c.f,
        meta: c.p ? `+${c.p}` : undefined,
        searchText: `${c.ar} ${c.fr} ${c.en} ${c.c}`,
      })),
    [sortedCountries, lang]
  );

  const stateOptions: SelectOption[] = useMemo(
    () => states.map((s) => ({ value: s.id, label: s.n, meta: `${s.d.length}` })),
    [states]
  );

  const selectedState = useMemo(
    () => states.find((s) => s.id === governorateId) || null,
    [states, governorateId]
  );

  const cityOptions: SelectOption[] = useMemo(
    () => (selectedState?.d ?? []).map((d) => ({ value: d, label: d })),
    [selectedState]
  );

  const serviceOptions: SelectOption[] = useMemo(
    () =>
      groupServiceCategories(categories).flatMap((group) =>
        group.items.map((c) => {
          const isGroup = c.id.startsWith(GROUP_CATEGORY_PREFIX);
          return {
            value: c.id,
            label: getCategoryName(c.id, c.name, lang),
            isGroup,
            indented: !isGroup,
            searchText: getCategorySearchText(c.id, c.name, c.description),
            icon: <ServiceIcon categoryId={c.id} iconKey={c.iconKey} size="xs" />,
          };
        })
      ),
    [categories, lang]
  );

  const filteredProviders = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return providers.filter((p) => {
      if (!categoryMatchesSelection(p.categoryId, categoryId, categories)) return false;
      if (countryCode && parseProviderCountryCode(p.governorateId) !== countryCode) return false;
      if (governorateId && p.governorateId !== governorateId) return false;
      if (delegation && p.delegation.toLowerCase() !== delegation.toLowerCase()) return false;
      if (q) {
        const text = [
          p.displayName,
          p.description,
          p.categoryName,
          getCategoryName(p.categoryId, p.categoryName, lang),
          p.governorateName,
          getGovernorateLabel(p.governorateId, p.governorateName, lang),
          p.delegation,
        ]
          .join(' ')
          .toLowerCase();
        return text.includes(q);
      }
      return true;
    });
  }, [providers, categories, queryText, categoryId, countryCode, governorateId, delegation, lang]);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-6 pb-28 md:py-10 space-y-6">
      {/* Header + Provider CTA */}
      <div className="rounded-3xl bg-[#0B1E3D] text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h1 className="font-display text-2xl md:text-3xl font-bold">
            {t.navProviders}
          </h1>
          <p className="text-sm md:text-base text-slate-200 leading-relaxed">
            {t.homeSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('account')}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <UserPlus className="w-5 h-5" />
          <span>{user ? t.navAccount : t.homeCreateAccountBtn}</span>
        </button>
      </div>

      {/* Global Filters */}
      <div className="bg-[#F6F8FB] border border-[#E6EAF0] rounded-2xl p-4 md:p-5 space-y-3">
        <div className="relative">
          <Search
            className={`w-4 h-4 text-[#64748B] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              lang === 'ar' ? 'right-4' : 'left-4'
            }`}
          />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={t.searchPlaceholder}
            className={`w-full min-h-[48px] rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1E3D] placeholder:text-[#94A3B8] focus:border-[#6D28D9] focus:outline-none ${
              lang === 'ar' ? 'pr-11 pl-4' : 'pl-11 pr-4'
            }`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <SearchableSelect
            label={t.searchServicesLabel}
            value={categoryId}
            options={serviceOptions}
            placeholder={t.searchAllServices}
            emptyOptionLabel={t.searchAllServices}
            onChange={setCategoryId}
            icon={<Briefcase className="w-4 h-4 text-amber-600" />}
          />

          <SearchableSelect
            label={t.fieldCountry}
            value={countryCode}
            options={countryOptions}
            placeholder={t.searchAllCountries}
            emptyOptionLabel={t.searchAllCountries}
            onChange={(next) => {
              setCountryCode(next);
              setGovernorateId('');
              setDelegation('');
            }}
            icon={<Globe className="w-4 h-4 text-sky-600" />}
          />

          <SearchableSelect
            label={t.fieldGovernorate}
            value={governorateId}
            options={stateOptions}
            placeholder={countryCode ? t.searchAllGovs : t.fieldSelectCountryFirst}
            emptyOptionLabel={countryCode ? t.searchAllGovs : undefined}
            disabled={!countryCode}
            onChange={(next) => {
              setGovernorateId(next);
              setDelegation('');
            }}
            icon={<MapPin className="w-4 h-4 text-rose-500" />}
          />

          <SearchableSelect
            label={t.fieldDelegation}
            value={delegation}
            options={cityOptions}
            placeholder={selectedState ? t.searchAllDelegations : t.fieldSelectGovFirst}
            emptyOptionLabel={selectedState ? t.searchAllDelegations : undefined}
            disabled={!selectedState}
            allowCustom
            onChange={setDelegation}
          />
        </div>
      </div>

      {!firebaseReady && <FirebaseSetupNotice compact />}

      {loadingPublic ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-44 rounded-2xl bg-[#F6F8FB] border border-[#E6EAF0] animate-pulse"
            />
          ))}
        </div>
      ) : filteredProviders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProviders.map((prov) => (
            <button
              key={prov.id}
              type="button"
              onClick={() => navigate('provider-detail', { providerId: prov.id })}
              className={`p-5 rounded-2xl bg-white border border-[#E6EAF0] hover:border-[#6D28D9]/50 transition-colors flex flex-col justify-between gap-4 cursor-pointer ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {prov.logoUrl ? (
                  <img
                    src={prov.logoUrl}
                    alt={prov.displayName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-[#E6EAF0] shrink-0"
                  />
                ) : (
                  <ServiceIcon categoryId={prov.categoryId} size="lg" />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <h2 className="font-display font-bold text-base text-[#0B1E3D] flex items-center gap-1.5">
                    <span className="truncate">{prov.displayName}</span>
                    {prov.verificationStatus === 'approved' && (
                      <BadgeCheck className="w-4 h-4 text-[#6D28D9] shrink-0" />
                    )}
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    {getCategoryName(prov.categoryId, prov.categoryName, lang)} ·{' '}
                    {getGovernorateLabel(prov.governorateId, prov.governorateName, lang)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
                {prov.description}
              </p>

              <div className="pt-3 border-t border-[#E6EAF0] flex items-center justify-between gap-2 text-xs text-[#64748B]">
                <span className="truncate">
                  {formatProviderLocation(
                    getGovernorateLabel(prov.governorateId, prov.governorateName, lang),
                    prov.delegation
                  )}
                </span>
                <span className="inline-flex items-center gap-1 text-[#6D28D9] font-semibold shrink-0">
                  <ArrowIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E6EAF0] bg-white p-8 md:p-10 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-xl bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
            {t.searchNoResults}
          </h2>
          <button
            type="button"
            onClick={() => navigate('account')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-bold hover:bg-[#5B21B6] transition-colors cursor-pointer"
          >
            {t.homeCreateAccountBtn}
          </button>
        </div>
      )}
    </div>
  );
}

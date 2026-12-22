import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Briefcase,
  Phone,
  MessageCircle,
  Globe,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  GROUP_CATEGORY_PREFIX,
  groupServiceCategories,
  categoryMatchesSelection,
} from '../data/defaultCategories';
import { fetchRegisteredProviders } from '../lib/firestoreService';
import { parseArabicError } from '../lib/firebase';
import {
  getCategoryName,
  getCategorySearchText,
  getGovernorateLabel,
} from '../lib/categoryTranslations';
import {
  buildWhatsAppDigits,
  formatProviderLocation,
  getCountryLabel,
  loadCountryStates,
  loadWorldCountries,
  parseProviderCountryCode,
  sortCountriesForLanguage,
  WorldCountry,
  WorldState,
} from '../lib/worldLocations';
import { ProviderProfile } from '../types';
import { SearchableSelect, SelectOption } from './SearchableSelect';
import { ServiceIcon } from './ServiceIcon';

export function ServicesView() {
  const { categories, governorates, filters, setFilters, notify, lang, t } = useApp();

  const [queryText, setQueryText] = useState(filters.query || '');
  const [categoryId, setCategoryId] = useState(filters.categoryId || '');
  const [countryCode, setCountryCode] = useState(filters.countryCode || '');
  const [governorateId, setGovernorateId] = useState(filters.governorateId || '');
  const [delegation, setDelegation] = useState(filters.delegation || '');

  const [countries, setCountries] = useState<WorldCountry[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [states, setStates] = useState<WorldState[]>([]);
  const [loadingStates, setLoadingStates] = useState(false);

  const [hasSearched, setHasSearched] = useState(false);
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<ProviderProfile[]>([]);

  // Load world countries once
  useEffect(() => {
    let active = true;
    setLoadingCountries(true);
    loadWorldCountries()
      .then((list) => {
        if (active) setCountries(list);
      })
      .catch(() => {
        // Fallback keeps search usable
      })
      .finally(() => {
        if (active) setLoadingCountries(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Load states whenever selected country changes
  useEffect(() => {
    if (!countryCode) {
      setStates([]);
      return;
    }
    let active = true;
    setLoadingStates(true);
    loadCountryStates(countryCode, governorates, lang)
      .then((list) => {
        if (active) setStates(list);
      })
      .catch(() => {
        if (active) setStates([]);
      })
      .finally(() => {
        if (active) setLoadingStates(false);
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
    () =>
      states.map((st) => ({
        value: st.id,
        label: st.n,
        meta: `${st.d.length}`,
      })),
    [states]
  );

  const selectedState = useMemo(
    () => states.find((s) => s.id === governorateId) || null,
    [states, governorateId]
  );

  const cityOptions: SelectOption[] = useMemo(
    () =>
      (selectedState?.d ?? []).map((city) => ({
        value: city,
        label: city,
      })),
    [selectedState]
  );

  const serviceOptions: SelectOption[] = useMemo(() => {
    return groupServiceCategories(categories).flatMap((group) =>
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
    );
  }, [categories, lang]);

  const hasActiveFilters = Boolean(
    queryText.trim() || categoryId || countryCode || governorateId || delegation
  );

  const handleReset = () => {
    setQueryText('');
    setCategoryId('');
    setCountryCode('');
    setGovernorateId('');
    setDelegation('');
    setFilters({
      query: '',
      categoryId: '',
      countryCode: '',
      governorateId: '',
      delegation: '',
    });
    setHasSearched(false);
    setResults([]);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({
      query: queryText,
      categoryId,
      countryCode,
      governorateId,
      delegation,
    });
    setSearching(true);
    setHasSearched(true);

    try {
      const fetched = await fetchRegisteredProviders(150);

      const q = queryText.trim().toLowerCase();
      const filtered = fetched.filter((p) => {
        if (!categoryMatchesSelection(p.categoryId, categoryId, categories)) return false;
        if (countryCode && parseProviderCountryCode(p.governorateId) !== countryCode) {
          return false;
        }
        if (governorateId && p.governorateId !== governorateId) return false;
        if (delegation && p.delegation.toLowerCase() !== delegation.toLowerCase()) return false;
        if (q) {
          const haystack = [
            p.displayName,
            p.categoryName,
            getCategoryName(p.categoryId, p.categoryName, lang),
            p.governorateName,
            getGovernorateLabel(p.governorateId, p.governorateName, lang),
            p.delegation,
            p.addressPublic || '',
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(q);
        }
        return true;
      });

      setResults(filtered);
    } catch (error) {
      notify(parseArabicError(error), 'error');
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const getDialCodeForProvider = (provider: ProviderProfile) => {
    const iso = parseProviderCountryCode(provider.governorateId);
    const match = countries.find((c) => c.c === iso);
    return match?.p || '216';
  };

  return (
    <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] bg-[#F6F8FB] px-4 md:px-6 pt-6 pb-28 md:py-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Search Form Panel */}
        <form
          onSubmit={handleSearch}
          className="lg:col-span-5 bg-white border border-[#E6EAF0] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4 lg:sticky lg:top-20"
        >
          {/* 1. Search Query */}
          <div className="space-y-1.5">
            <label htmlFor="search-input" className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]">
              <span className="w-6 h-6 rounded-md bg-violet-50 text-violet-600 inline-flex items-center justify-center shrink-0">
                <Search className="w-3.5 h-3.5" />
              </span>
              <span>{t.searchLabel}</span>
            </label>
            <div className="relative">
              <Search
                className={`w-4 h-4 text-[#64748B] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  lang === 'ar' ? 'right-4' : 'left-4'
                }`}
              />
              <input
                id="search-input"
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full min-h-[48px] rounded-xl border border-[#CBD5E1] text-sm text-[#0B1E3D] placeholder:text-[#94A3B8] focus:border-[#6D28D9] focus:outline-none ${
                  lang === 'ar' ? 'pr-11 pl-4' : 'pl-11 pr-4'
                }`}
              />
            </div>
          </div>

          {/* 2. Service Picker */}
          <div className="space-y-1.5">
            <label htmlFor="search-service" className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]">
              <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 inline-flex items-center justify-center shrink-0">
                <Briefcase className="w-3.5 h-3.5" />
              </span>
              <span>{t.searchServicesLabel}</span>
            </label>
            <SearchableSelect
              id="search-service"
              label={t.searchServicesLabel}
              value={categoryId}
              options={serviceOptions}
              placeholder={t.searchAllServices}
              emptyOptionLabel={t.searchAllServices}
              onChange={setCategoryId}
              icon={<Briefcase className="w-4 h-4 text-amber-600" />}
            />
          </div>

          {/* 3. Country Picker (250 countries) */}
          <div className="space-y-1.5">
            <label htmlFor="search-country" className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]">
              <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-600 inline-flex items-center justify-center shrink-0">
                <Globe className="w-3.5 h-3.5" />
              </span>
              <span>{t.fieldCountry}</span>
            </label>
            <SearchableSelect
              id="search-country"
              label={t.fieldCountry}
              value={countryCode}
              options={countryOptions}
              placeholder={t.searchAllCountries}
              emptyOptionLabel={t.searchAllCountries}
              loading={loadingCountries}
              onChange={(next) => {
                setCountryCode(next);
                setGovernorateId('');
                setDelegation('');
              }}
              icon={<Globe className="w-4 h-4 text-sky-600" />}
            />
          </div>

          {/* 4. State / Governorate Picker */}
          <div className="space-y-1.5">
            <label htmlFor="search-gov" className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]">
              <span className="w-6 h-6 rounded-md bg-rose-50 text-rose-500 inline-flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span>{t.fieldGovernorate}</span>
            </label>
            <SearchableSelect
              id="search-gov"
              label={t.fieldGovernorate}
              value={governorateId}
              options={stateOptions}
              placeholder={countryCode ? t.searchAllGovs : t.fieldSelectCountryFirst}
              emptyOptionLabel={countryCode ? t.searchAllGovs : undefined}
              disabled={!countryCode}
              loading={loadingStates}
              onChange={(next) => {
                setGovernorateId(next);
                setDelegation('');
              }}
              icon={<MapPin className="w-4 h-4 text-rose-500" />}
            />
          </div>

          {/* 5. City / Delegation Picker */}
          <div className="space-y-1.5">
            <label htmlFor="search-del" className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]">
              <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 inline-flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span>{t.fieldDelegation}</span>
            </label>
            <SearchableSelect
              id="search-del"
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

          {/* Actions */}
          <div className="pt-2 space-y-2.5">
            <button
              type="submit"
              disabled={searching}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-xl bg-[#0B1E3D] text-white text-base font-bold hover:bg-[#132B52] disabled:opacity-70 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>{searching ? t.searchSearching : t.searchBtn}</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-semibold text-[#64748B] hover:text-[#0B1E3D] hover:bg-[#F6F8FB] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.searchResetFilters}</span>
              </button>
            )}
          </div>
        </form>

        {/* Results Panel */}
        <div className="lg:col-span-7 space-y-3.5">
          {!hasSearched ? (
            <div className="hidden lg:flex flex-col items-center justify-center text-center min-h-[360px] rounded-3xl border border-dashed border-[#CBD5E1] bg-white/60 p-8 space-y-3">
              <span className="w-12 h-12 rounded-2xl bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center">
                <Search className="w-5 h-5" />
              </span>
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                {t.homeSearchBtn}
              </h2>
              <p className="text-sm text-[#64748B] max-w-sm leading-relaxed">
                {t.homeSubtitle}
              </p>
            </div>
          ) : searching ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-28 rounded-2xl bg-white border border-[#E6EAF0] animate-pulse"
                />
              ))}
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="flex items-center justify-between px-1 text-xs font-semibold text-[#64748B]">
                <span>
                  {t.searchResultsLabel} ·{' '}
                  <span className="tabular-nums text-[#0B1E3D]">{results.length}</span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {results.map((provider) => {
                  const hasPhone =
                    Boolean(provider.phonePublic) && provider.phonePublic !== '00000000';
                  const waDigits = hasPhone
                    ? buildWhatsAppDigits(
                        provider.phonePublic || '',
                        getDialCodeForProvider(provider)
                      )
                    : '';

                  return (
                    <article
                      key={provider.id}
                      className="bg-white border border-[#E6EAF0] rounded-2xl p-5 space-y-3 transition-colors hover:border-[#CBD5E1]"
                    >
                      <div className="flex items-start gap-3">
                        <ServiceIcon categoryId={provider.categoryId} size="md" />
                        <div className="min-w-0 flex-1 space-y-1">
                          <h2 className="font-display font-bold text-base text-[#0B1E3D] truncate">
                            {provider.displayName}
                          </h2>
                          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                            <span>{getCategoryName(provider.categoryId, provider.categoryName, lang)}</span>
                            <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#64748B]">
                              {formatProviderLocation(
                                getGovernorateLabel(provider.governorateId, provider.governorateName, lang),
                                provider.delegation
                              )}
                            </span>
                          </p>
                        </div>
                      </div>

                      {hasPhone && (
                        <div className="pt-3 border-t border-[#F1F5FA] flex flex-wrap items-center justify-between gap-2.5">
                          <a
                            href={`tel:${(provider.phonePublic || '').replace(/\s+/g, '')}`}
                            className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#F6F8FB] hover:bg-slate-200 text-sm font-bold text-[#0B1E3D] transition-colors tabular-nums"
                            dir="ltr"
                          >
                            <Phone className="w-4 h-4 shrink-0" />
                            <span>{provider.phonePublic}</span>
                          </a>

                          {waDigits.length >= 8 && (
                            <a
                              href={`https://wa.me/${waDigits}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors"
                            >
                              <MessageCircle className="w-4 h-4 shrink-0" />
                              <span>{t.searchWhatsapp}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="bg-white border border-[#E6EAF0] rounded-2xl p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-[#475569]">
                {t.searchNoResults}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#F6F8FB] hover:bg-slate-200 text-xs font-bold text-[#0B1E3D] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.searchResetFilters}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

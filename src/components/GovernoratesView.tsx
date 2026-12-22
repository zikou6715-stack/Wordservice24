import { useEffect, useMemo, useState } from 'react';
import { MapPin, ArrowLeft, ArrowRight, Search, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_COUNTRY_CODE,
  getCountryLabel,
  loadCountryStates,
  loadWorldCountries,
  sortCountriesForLanguage,
  WorldCountry,
  WorldState,
} from '../lib/worldLocations';
import { SearchableSelect, SelectOption } from './SearchableSelect';

const MAX_VISIBLE_STATES = 60;
const MAX_VISIBLE_CITIES = 120;

export function GovernoratesView() {
  const { governorates, navigate, lang, t } = useApp();

  const [countries, setCountries] = useState<WorldCountry[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE);

  const [states, setStates] = useState<WorldState[]>([]);
  const [loadingStates, setLoadingStates] = useState(false);
  const [selectedStateId, setSelectedStateId] = useState('');
  const [stateSearch, setStateSearch] = useState('');

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    let active = true;
    setLoadingCountries(true);
    loadWorldCountries()
      .then((list) => {
        if (active) setCountries(list);
      })
      .catch(() => {
        // Fallback keeps Tunisia active
      })
      .finally(() => {
        if (active) setLoadingCountries(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoadingStates(true);
    setStateSearch('');
    loadCountryStates(countryCode, governorates, lang)
      .then((list) => {
        if (!active) return;
        setStates(list);
        setSelectedStateId(list[0]?.id || '');
      })
      .catch(() => {
        if (!active) return;
        setStates([]);
        setSelectedStateId('');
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

  const selectedCountry = useMemo(
    () => countries.find((c) => c.c === countryCode) || null,
    [countries, countryCode]
  );

  const countryOptions: SelectOption[] = useMemo(
    () =>
      sortedCountries.map((c) => ({
        value: c.c,
        label: getCountryLabel(c, lang),
        prefix: c.f,
        meta: `${c.sc}`,
        searchText: `${c.ar} ${c.fr} ${c.en} ${c.c}`,
      })),
    [sortedCountries, lang]
  );

  const filteredStates = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return states;
    return states.filter(
      (st) =>
        st.n.toLowerCase().includes(q) ||
        st.d.some((city) => city.toLowerCase().includes(q))
    );
  }, [states, stateSearch]);

  const activeState =
    states.find((s) => s.id === selectedStateId) || filteredStates[0] || states[0] || null;

  const visibleCities = useMemo(() => {
    if (!activeState) return [];
    const q = stateSearch.trim().toLowerCase();
    const list = q && !activeState.n.toLowerCase().includes(q)
      ? activeState.d.filter((c) => c.toLowerCase().includes(q))
      : activeState.d;
    return list.slice(0, MAX_VISIBLE_CITIES);
  }, [activeState, stateSearch]);

  const totalCities = useMemo(
    () => states.reduce((acc, st) => acc + st.d.length, 0),
    [states]
  );

  const countryDisplay =
    getCountryLabel(selectedCountry, lang) ||
    (countryCode === 'TN'
      ? lang === 'ar'
        ? 'تونس'
        : lang === 'fr'
          ? 'Tunisie'
          : 'Tunisia'
      : countryCode);

  return (
    <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] bg-[#F6F8FB]">
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-6 pb-28 md:py-10 space-y-6">
        {/* Heading */}
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D]">
            {t.dirTitle}
          </h1>
          <p className="text-sm md:text-base text-[#64748B]">
            {t.dirSubtitle}
          </p>
          <p className="text-xs sm:text-sm text-[#475569] tabular-nums pt-0.5">
            {selectedCountry?.f ? `${selectedCountry.f} ` : ''}
            <span className="font-bold text-[#0B1E3D]">{countryDisplay}</span>
            <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>
              {states.length} {t.dirStatesLabel}
            </span>
            <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>
              {totalCities.toLocaleString()} {t.dirCitiesLabel}
            </span>
          </p>
        </div>

        {/* Simple 2-control filter bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
          <SearchableSelect
            id="dir-country"
            label={t.fieldCountry}
            value={countryCode}
            options={countryOptions}
            placeholder={t.fieldCountryPlaceholder}
            loading={loadingCountries}
            onChange={(next) => setCountryCode(next || DEFAULT_COUNTRY_CODE)}
            icon={<Globe className="w-4 h-4" />}
          />

          <div className="relative">
            <Search
              className={`w-4 h-4 text-[#64748B] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                lang === 'ar' ? 'right-4' : 'left-4'
              }`}
            />
            <input
              type="search"
              value={stateSearch}
              onChange={(e) => setStateSearch(e.target.value)}
              placeholder={t.dirSearchState}
              className={`w-full min-h-[48px] rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1E3D] placeholder:text-[#94A3B8] focus:border-[#6D28D9] focus:outline-none ${
                lang === 'ar' ? 'pr-11 pl-4' : 'pl-11 pr-4'
              }`}
            />
          </div>
        </div>

        {/* Split layout */}
        {loadingStates ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 h-72 rounded-2xl bg-white border border-[#E6EAF0] animate-pulse" />
            <div className="lg:col-span-7 h-72 rounded-2xl bg-white border border-[#E6EAF0] animate-pulse" />
          </div>
        ) : filteredStates.length === 0 ? (
          <div className="bg-white border border-[#E6EAF0] rounded-2xl p-8 text-center text-sm text-[#64748B]">
            {t.dirNoStates}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* States / Governorates list */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {filteredStates.slice(0, MAX_VISIBLE_STATES).map((st) => {
                const active = activeState?.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStateId(st.id)}
                    className={`p-3.5 rounded-xl border transition-colors cursor-pointer min-h-[68px] flex flex-col justify-between ${
                      lang === 'ar' ? 'text-right' : 'text-left'
                    } ${
                      active
                        ? 'bg-[#0B1E3D] border-[#0B1E3D] text-white'
                        : 'bg-white border-[#E6EAF0] text-[#0B1E3D] hover:border-[#6D28D9]/60'
                    }`}
                  >
                    <span className="font-display font-bold text-sm leading-snug line-clamp-2">
                      {st.n}
                    </span>
                    <span
                      className={`text-xs mt-1 tabular-nums ${
                        active ? 'text-slate-200' : 'text-[#64748B]'
                      }`}
                    >
                      {st.d.length} {t.dirCitiesLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Cities / Delegations panel */}
            {activeState && (
              <div className="lg:col-span-7 bg-white border border-[#E6EAF0] rounded-2xl p-5 md:p-6 space-y-5 lg:sticky lg:top-20">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6EAF0] pb-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-xl font-bold text-[#0B1E3D] flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#6D28D9] shrink-0" />
                      <span>{activeState.n}</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#64748B] tabular-nums">
                      {countryDisplay} · {activeState.d.length} {t.dirCitiesLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigate('services', {
                        filters: { countryCode, governorateId: activeState.id, delegation: '' },
                      })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#0B1E3D] text-white text-xs sm:text-sm font-bold hover:bg-[#132B52] transition-colors cursor-pointer"
                  >
                    <span>{t.dirViewServices}</span>
                    <ArrowIcon className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleCities.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() =>
                        navigate('services', {
                          filters: {
                            countryCode,
                            governorateId: activeState.id,
                            delegation: city,
                          },
                        })
                      }
                      className={`group p-3.5 rounded-xl bg-[#F6F8FB] hover:bg-[#F5F3FF] border border-transparent hover:border-[#DDD6FE] transition-colors flex items-center justify-between gap-2 cursor-pointer min-h-[48px] ${
                        lang === 'ar' ? 'text-right' : 'text-left'
                      }`}
                    >
                      <span className="text-sm font-medium text-[#0B1E3D] group-hover:text-[#6D28D9] truncate">
                        {city}
                      </span>
                      <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#6D28D9] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

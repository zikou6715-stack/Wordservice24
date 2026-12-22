import { AppLanguage, Governorate } from '../types';
import { getGovernorateLabel } from './categoryTranslations';

export interface WorldCountry {
  /** ISO 3166-1 alpha-2 code (e.g. "TN", "FR", "US") */
  c: string;
  /** Arabic name */
  ar: string;
  /** French name */
  fr: string;
  /** English name */
  en: string;
  /** Calling code digits without + */
  p: string;
  /** Unicode flag emoji */
  f: string;
  /** Number of states/regions */
  sc: number;
}

export interface WorldState {
  /** Firestore-safe ID (e.g. "tunis" for TN, "cc-FR-IDF" for France) */
  id: string;
  /** Region/state code */
  c: string;
  /** State/governorate display name */
  n: string;
  /** Delegations / cities / districts */
  d: string[];
}

export const GLOBAL_ID_PREFIX = 'cc-';
export const DEFAULT_COUNTRY_CODE = 'TN';

// Priority countries shown at the top of the country picker for quick access
const PINNED_COUNTRY_CODES = ['TN', 'DZ', 'MA', 'LY', 'EG', 'SA', 'AE', 'QA', 'FR', 'DE', 'IT', 'BE', 'GB', 'CA', 'US'];

let countriesCache: WorldCountry[] | null = null;
let countriesPromise: Promise<WorldCountry[]> | null = null;
const statesCache = new Map<string, WorldState[]>();
const statesPromises = new Map<string, Promise<WorldState[]>>();

export function getCountryLabel(country: WorldCountry | undefined | null, lang: AppLanguage): string {
  if (!country) return '';
  if (lang === 'fr') return country.fr || country.en || country.c;
  if (lang === 'en') return country.en || country.fr || country.c;
  return country.ar || country.en || country.c;
}

export function sortCountriesForLanguage(countries: WorldCountry[], lang: AppLanguage): WorldCountry[] {
  const pinnedIndex = new Map<string, number>();
  PINNED_COUNTRY_CODES.forEach((code, idx) => pinnedIndex.set(code, idx));
  const locale = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';

  return [...countries].sort((a, b) => {
    const aPin = pinnedIndex.get(a.c);
    const bPin = pinnedIndex.get(b.c);
    if (aPin !== undefined && bPin !== undefined) return aPin - bPin;
    if (aPin !== undefined) return -1;
    if (bPin !== undefined) return 1;
    return getCountryLabel(a, lang).localeCompare(getCountryLabel(b, lang), locale);
  });
}

export async function loadWorldCountries(): Promise<WorldCountry[]> {
  if (countriesCache) return countriesCache;
  if (!countriesPromise) {
    countriesPromise = fetch('/world/countries.json')
      .then(async (res) => {
        if (!res.ok) throw new Error('FAILED_TO_LOAD_COUNTRIES');
        const data = (await res.json()) as WorldCountry[];
        countriesCache = data;
        return data;
      })
      .catch((err) => {
        countriesPromise = null;
        throw err;
      });
  }
  return countriesPromise;
}

export function mapTunisiaGovernoratesToWorldStates(
  governorates: Governorate[],
  lang: AppLanguage = 'ar'
): WorldState[] {
  return governorates.map((g) => ({
    id: g.id,
    c: g.code,
    n: getGovernorateLabel(g.id, g.name, lang),
    d: g.delegations,
  }));
}

export async function loadCountryStates(
  countryCode: string,
  tunisiaGovernorates: Governorate[],
  lang: AppLanguage = 'ar'
): Promise<WorldState[]> {
  const iso = (countryCode || '').toUpperCase().trim();
  if (!iso) return [];

  if (iso === DEFAULT_COUNTRY_CODE) {
    return mapTunisiaGovernoratesToWorldStates(tunisiaGovernorates, lang);
  }

  const cached = statesCache.get(iso);
  if (cached) return cached;

  const inflight = statesPromises.get(iso);
  if (inflight) return inflight;

  const promise = fetch(`/world/states/${encodeURIComponent(iso)}.json`)
    .then(async (res) => {
      if (!res.ok) throw new Error(`FAILED_TO_LOAD_STATES_${iso}`);
      const data = (await res.json()) as { s: WorldState[] };
      const states = Array.isArray(data?.s) ? data.s : [];
      statesCache.set(iso, states);
      return states;
    })
    .catch((err) => {
      statesPromises.delete(iso);
      throw err;
    });

  statesPromises.set(iso, promise);
  return promise;
}

/**
 * Extracts ISO country code from a stored provider `governorateId`.
 * Legacy/Tunisia IDs (e.g. "tunis", "sfax") map cleanly to "TN".
 * Global IDs follow the format "cc-<ISO>-<stateCode>".
 */
export function parseProviderCountryCode(governorateId: string | undefined | null): string {
  if (!governorateId) return DEFAULT_COUNTRY_CODE;
  if (governorateId.startsWith(GLOBAL_ID_PREFIX)) {
    const parts = governorateId.split('-');
    if (parts.length >= 2 && /^[A-Z]{2}$/i.test(parts[1])) {
      return parts[1].toUpperCase();
    }
  }
  return DEFAULT_COUNTRY_CODE;
}

/**
 * Encodes a global (country + state + city/delegation) selection into the
 * existing Firestore-validated provider fields so saves work without requiring
 * any Firestore security rules schema changes.
 */
export function encodeProviderLocation(params: {
  country: WorldCountry | null;
  countryCode: string;
  state: WorldState;
  city: string;
  lang: AppLanguage;
}): {
  governorate: Governorate;
  delegation: string;
  address: string;
  descriptionLocation: string;
} {
  const { country, countryCode, state, city, lang } = params;
  const iso = (countryCode || DEFAULT_COUNTRY_CODE).toUpperCase();
  const cleanCity = city.trim().slice(0, 120);
  const countryLabel = getCountryLabel(country, lang) || iso;

  if (iso === DEFAULT_COUNTRY_CODE) {
    const tnRegion = lang === 'fr' ? 'Tunisie' : lang === 'en' ? 'Tunisia' : 'تونس';
    const comma = lang === 'ar' ? '، ' : ', ';
    const descLoc =
      lang === 'ar'
        ? `ولاية ${state.n} (${cleanCity})`
        : `${state.n} (${cleanCity})`;
    return {
      governorate: {
        id: state.id,
        name: state.n.slice(0, 120),
        code: state.c.slice(0, 10) || 'TN',
        region: tnRegion,
        delegations: state.d,
        order: 1,
      },
      delegation: cleanCity,
      address: `${state.n}${comma}${cleanCity}`.slice(0, 240),
      descriptionLocation: descLoc,
    };
  }

  const combinedName = `${countryLabel} — ${state.n}`.slice(0, 120);
  const comma = lang === 'ar' ? '، ' : ', ';
  return {
    governorate: {
      id: state.id,
      name: combinedName,
      code: iso.slice(0, 10),
      region: countryLabel.slice(0, 80),
      delegations: state.d,
      order: 1,
    },
    delegation: cleanCity,
    address: `${countryLabel}${comma}${state.n}${comma}${cleanCity}`.slice(0, 240),
    descriptionLocation: `${countryLabel} - ${state.n} (${cleanCity})`,
  };
}

/**
 * Formats a phone number into digits suitable for `https://wa.me/<digits>`.
 */
export function buildWhatsAppDigits(phone: string, dialCode = '216'): string {
  const trimmed = phone.trim();
  const rawDigits = trimmed.replace(/[^0-9]/g, '');
  if (!rawDigits) return '';
  if (trimmed.startsWith('+')) return rawDigits;
  if (rawDigits.startsWith('00')) return rawDigits.slice(2);
  const cleanDial = (dialCode || '').replace(/[^0-9]/g, '');
  if (cleanDial === '216' && rawDigits.length === 8) {
    return `216${rawDigits}`;
  }
  if (cleanDial && !rawDigits.startsWith(cleanDial) && rawDigits.length <= 10) {
    return `${cleanDial}${rawDigits.replace(/^0+/, '')}`;
  }
  return rawDigits;
}

/** Returns a short localized display label for a provider location. */
export function formatProviderLocation(governorateName: string, delegation: string): string {
  const gov = (governorateName || '').trim();
  const del = (delegation || '').trim();
  if (gov && del) return `${gov} · ${del}`;
  return gov || del;
}

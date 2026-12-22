import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  isFirebaseConfigured,
  signInWithGoogleAccount,
  signOutAccount,
  testConnection,
  parseArabicError,
} from '../lib/firebase';
import {
  checkIsAdmin,
  fetchApprovedProviders,
  fetchCategories,
  fetchGovernorates,
  fetchMyProviderPrivate,
  fetchProviderById,
  fetchProviderServices,
  fetchPublicServices,
} from '../lib/firestoreService';
import { DEFAULT_CATEGORIES } from '../data/defaultCategories';
import { TUNISIA_GOVERNORATES } from '../data/tunisiaLocations';
import {
  AppLanguage,
  AppView,
  FontScale,
  Governorate,
  ProviderPrivateInfo,
  ProviderProfile,
  SearchFilters,
  ServiceCategory,
  ServiceListing,
  ToastMessage,
} from '../types';
import { TRANSLATIONS, Translations } from '../lib/i18n';

interface AppContextValue {
  // Navigation
  view: AppView;
  navigate: (
    view: AppView,
    options?: {
      serviceId?: string;
      providerId?: string;
      filters?: Partial<SearchFilters>;
      requireGoogleStep?: boolean;
    }
  ) => void;
  requireGoogleStep: boolean;
  clearRequireGoogleStep: () => void;
  goBack: () => void;
  canGoBack: boolean;
  selectedServiceId: string | null;
  selectedProviderId: string | null;
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  resetFilters: () => void;

  // Auth & Firebase status
  firebaseReady: boolean;
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  signInGoogle: () => Promise<boolean>;
  signOut: () => Promise<void>;

  // Data
  categories: ServiceCategory[];
  governorates: Governorate[];
  services: ServiceListing[];
  providers: ProviderProfile[];
  loadingPublic: boolean;
  dataError: string | null;
  refreshPublicData: () => Promise<void>;

  // Current Provider
  myProvider: ProviderProfile | null;
  myPrivateInfo: ProviderPrivateInfo | null;
  myServices: ServiceListing[];
  loadingProvider: boolean;
  refreshMyProvider: () => Promise<void>;
  removeProviderLocally: (uid: string) => void;

  // Toasts
  toasts: ToastMessage[];
  notify: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;

  // Preferences & i18n
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  t: Translations;
}

const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  categoryId: '',
  countryCode: '',
  governorateId: '',
  delegation: '',
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<AppView>('home');
  const [viewHistory, setViewHistory] = useState<AppView[]>([]);
  const viewRef = useRef<AppView>('home');
  const viewHistoryRef = useRef<AppView[]>([]);
  viewRef.current = view;
  viewHistoryRef.current = viewHistory;
  const [requireGoogleStep, setRequireGoogleStep] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [lang, setLangState] = useState<AppLanguage>(() => {
    try {
      const saved = window.localStorage.getItem('khadmet_lang');
      if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ar';
  });
  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    try {
      const saved = window.localStorage.getItem('khadmet_font_scale');
      if (saved === 'small' || saved === 'normal' || saved === 'large') return saved;
    } catch {
      // ignore storage errors
    }
    return 'normal';
  });

  const setLang = useCallback((nextLang: AppLanguage) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem('khadmet_lang', nextLang);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setFontScale = useCallback((nextScale: FontScale) => {
    setFontScaleState(nextScale);
    try {
      window.localStorage.setItem('khadmet_font_scale', nextScale);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const currentT = TRANSLATIONS[lang];
    document.title = `${currentT.brandName} | ${currentT.homeTitle}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', currentT.homeSubtitle);
    }
  }, [lang]);

  useEffect(() => {
    const px = fontScale === 'small' ? '14px' : fontScale === 'large' ? '18px' : '16px';
    document.documentElement.style.fontSize = px;
  }, [fontScale]);

  const t = TRANSLATIONS[lang];

  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [categories, setCategories] = useState<ServiceCategory[]>(DEFAULT_CATEGORIES);
  const [governorates, setGovernorates] = useState<Governorate[]>(TUNISIA_GOVERNORATES);
  const [services, setServices] = useState<ServiceListing[]>([]);
  const [providers, setProviders] = useState<ProviderProfile[]>([]);
  const [loadingPublic, setLoadingPublic] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [myProvider, setMyProvider] = useState<ProviderProfile | null>(null);
  const [myPrivateInfo, setMyPrivateInfo] = useState<ProviderPrivateInfo | null>(null);
  const [myServices, setMyServices] = useState<ServiceListing[]>([]);
  const [loadingProvider, setLoadingProvider] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, type: ToastMessage['type'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4500);
    },
    [dismissToast]
  );

  const refreshPublicData = useCallback(async () => {
    if (!isFirebaseConfigured) {
      setCategories(DEFAULT_CATEGORIES);
      setGovernorates(TUNISIA_GOVERNORATES);
      setServices([]);
      setProviders([]);
      setDataError(null);
      return;
    }
    setLoadingPublic(true);
    setDataError(null);
    try {
      const [remoteCats, remoteGovs, remoteProviders, remoteServices] = await Promise.all([
        fetchCategories(),
        fetchGovernorates(),
        fetchApprovedProviders(80),
        fetchPublicServices(100),
      ]);
      setCategories(remoteCats.length > 0 ? remoteCats : DEFAULT_CATEGORIES);
      setGovernorates(remoteGovs.length > 0 ? remoteGovs : TUNISIA_GOVERNORATES);
      setProviders(remoteProviders);
      setServices(remoteServices);
    } catch (error) {
      setDataError(parseArabicError(error));
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  const refreshMyProvider = useCallback(async () => {
    if (!isFirebaseConfigured || !user) {
      setMyProvider(null);
      setMyPrivateInfo(null);
      setMyServices([]);
      return;
    }
    setLoadingProvider(true);
    try {
      const profile = await fetchProviderById(user.uid);
      setMyProvider(profile);
      if (profile) {
        const hasEmail = Boolean(user.email && user.email.trim().length >= 3);
        const [priv, svcs] = await Promise.all([
          hasEmail ? fetchMyProviderPrivate(user.uid) : Promise.resolve(null),
          fetchProviderServices(user.uid, false),
        ]);
        setMyPrivateInfo(priv);
        setMyServices(svcs);
      } else {
        setMyPrivateInfo(null);
        setMyServices([]);
      }
    } catch (error) {
      notify(parseArabicError(error), 'error');
    } finally {
      setLoadingProvider(false);
    }
  }, [user, notify]);

  const removeProviderLocally = useCallback((uid: string) => {
    setProviders((prev) => prev.filter((p) => p.id !== uid && p.ownerId !== uid));
    setServices((prev) => prev.filter((s) => s.providerId !== uid && s.ownerId !== uid));
    setMyProvider((prev) => (prev && (prev.id === uid || prev.ownerId === uid) ? null : prev));
    setMyPrivateInfo((prev) => (prev && prev.ownerId === uid ? null : prev));
    setMyServices((prev) => prev.filter((s) => s.providerId !== uid && s.ownerId !== uid));
  }, []);

  // Boot connection check & load public catalog
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    testConnection();
    refreshPublicData();
  }, [refreshPublicData]);

  // Auth listener
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const adminStatus = await checkIsAdmin(
          currentUser.uid,
          currentUser.email,
          currentUser.emailVerified
        );
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
        setMyProvider(null);
        setMyPrivateInfo(null);
        setMyServices([]);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (authReady && user) {
      refreshMyProvider();
    }
  }, [authReady, user, refreshMyProvider]);

  const navigate = useCallback(
    (
      nextView: AppView,
      options?: {
        serviceId?: string;
        providerId?: string;
        filters?: Partial<SearchFilters>;
        requireGoogleStep?: boolean;
      }
    ) => {
      if (options?.serviceId !== undefined) {
        setSelectedServiceId(options.serviceId);
      }
      if (options?.providerId !== undefined) {
        setSelectedProviderId(options.providerId);
      }
      if (options?.filters) {
        setFilters({ ...DEFAULT_FILTERS, ...options.filters });
      }
      setRequireGoogleStep(Boolean(options?.requireGoogleStep));
      const current = viewRef.current;
      if (current !== nextView) {
        const nextHistory = [...viewHistoryRef.current.slice(-19), current];
        viewHistoryRef.current = nextHistory;
        setViewHistory(nextHistory);
      }
      viewRef.current = nextView;
      setView(nextView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const goBack = useCallback(() => {
    setRequireGoogleStep(false);
    const history = viewHistoryRef.current;
    if (history.length === 0) {
      viewRef.current = 'home';
      setView('home');
    } else {
      const previous = history[history.length - 1];
      const nextHistory = history.slice(0, -1);
      viewHistoryRef.current = nextHistory;
      setViewHistory(nextHistory);
      viewRef.current = previous;
      setView(previous);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearRequireGoogleStep = useCallback(() => {
    setRequireGoogleStep(false);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const signInGoogle = useCallback(async (): Promise<boolean> => {
    try {
      const signedIn = await signInWithGoogleAccount();
      const comma = lang === 'ar' ? '،' : ',';
      notify(`${t.msgWelcome}${comma} ${signedIn.displayName || signedIn.email}.`, 'success');
      return true;
    } catch (error) {
      notify(parseArabicError(error), 'error');
      return false;
    }
  }, [notify, lang, t.msgWelcome]);

  const signOut = useCallback(async () => {
    try {
      await signOutAccount();
      setMyProvider(null);
      setMyPrivateInfo(null);
      setMyServices([]);
      setIsAdmin(false);
      notify(t.msgSignedOut, 'info');
      viewHistoryRef.current = [];
      setViewHistory([]);
      viewRef.current = 'home';
      setView('home');
    } catch (error) {
      notify(parseArabicError(error), 'error');
    }
  }, [notify, t.msgSignedOut]);

  return (
    <AppContext.Provider
      value={{
        view,
        navigate,
        requireGoogleStep,
        clearRequireGoogleStep,
        goBack,
        canGoBack: view !== 'home' || viewHistory.length > 0,
        selectedServiceId,
        selectedProviderId,
        filters,
        setFilters,
        resetFilters,
        firebaseReady: isFirebaseConfigured,
        authReady,
        user,
        isAdmin,
        signInGoogle,
        signOut,
        categories,
        governorates,
        services,
        providers,
        loadingPublic,
        dataError,
        refreshPublicData,
        myProvider,
        myPrivateInfo,
        myServices,
        loadingProvider,
        refreshMyProvider,
        removeProviderLocally,
        toasts,
        notify,
        dismissToast,
        lang,
        setLang,
        fontScale,
        setFontScale,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

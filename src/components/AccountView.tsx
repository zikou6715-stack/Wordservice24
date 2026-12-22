import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Globe,
  LogOut,
  MapPin,
  Phone,
  Save,
  Trash2,
  User,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GROUP_CATEGORY_PREFIX, groupServiceCategories } from '../data/defaultCategories';
import {
  deleteProviderDocuments,
  registerProviderProfile,
  updateProviderProfile,
} from '../lib/firestoreService';
import { deleteCurrentAuthAccount, parseArabicError } from '../lib/firebase';
import { getCategoryName, getCategorySearchText } from '../lib/categoryTranslations';
import { isValidPhone } from '../lib/validation';
import {
  DEFAULT_COUNTRY_CODE,
  encodeProviderLocation,
  getCountryLabel,
  loadCountryStates,
  loadWorldCountries,
  parseProviderCountryCode,
  sortCountriesForLanguage,
  WorldCountry,
  WorldState,
} from '../lib/worldLocations';
import { SearchableSelect, SelectOption } from './SearchableSelect';
import { GoogleColorIcon, ServiceIcon } from './ServiceIcon';

export function AccountView() {
  const {
    authReady,
    user,
    signInGoogle,
    signOut,
    categories,
    governorates,
    myProvider,
    myPrivateInfo,
    loadingProvider,
    refreshMyProvider,
    refreshPublicData,
    removeProviderLocally,
    navigate,
    notify,
    lang,
    t,
  } = useApp();

  const [signingIn, setSigningIn] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [cancelingService, setCancelingService] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE);
  const [governorateId, setGovernorateId] = useState('');
  const [delegation, setDelegation] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [phone, setPhone] = useState('');

  const [countries, setCountries] = useState<WorldCountry[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [states, setStates] = useState<WorldState[]>([]);
  const [loadingStates, setLoadingStates] = useState(false);

  const isGoogleUser = Boolean(user && !user.isAnonymous && user.email);

  // Load world countries once
  useEffect(() => {
    let active = true;
    setLoadingCountries(true);
    loadWorldCountries()
      .then((list) => {
        if (active) setCountries(list);
      })
      .catch(() => {
        // Keep Tunisia fallback active
      })
      .finally(() => {
        if (active) setLoadingCountries(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Pre-fill saved provider fields (supports both Tunisia & global records)
  useEffect(() => {
    if (myProvider) {
      setName(myProvider.displayName || user?.displayName || '');
      const inferredCountry = parseProviderCountryCode(myProvider.governorateId);
      setCountryCode(inferredCountry);
      setGovernorateId(myProvider.governorateId || '');
      setDelegation(myProvider.delegation || '');
      setCategoryId(myProvider.categoryId || '');
      const savedPhone = myProvider.phonePublic || myPrivateInfo?.phone || '';
      setPhone(savedPhone === '00000000' ? '' : savedPhone);
    } else if (isGoogleUser) {
      setName(user?.displayName || '');
      setCountryCode(DEFAULT_COUNTRY_CODE);
      setGovernorateId('');
      setDelegation('');
      setCategoryId('');
      setPhone('');
    } else {
      setName('');
      setCountryCode(DEFAULT_COUNTRY_CODE);
      setGovernorateId('');
      setDelegation('');
      setCategoryId('');
      setPhone('');
    }
  }, [myProvider, myPrivateInfo, isGoogleUser, user?.displayName]);

  // Load states for the selected country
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

  const selectedCountry = useMemo(
    () => countries.find((c) => c.c === countryCode) || null,
    [countries, countryCode]
  );

  const selectedState = useMemo(
    () => states.find((s) => s.id === governorateId) || null,
    [states, governorateId]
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

  const cityOptions: SelectOption[] = useMemo(
    () =>
      (selectedState?.d ?? []).map((city) => ({
        value: city,
        label: city,
      })),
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

  const phoneIsValid = isValidPhone(phone);

  const hasFormInput = Boolean(
    name.trim() || governorateId || delegation || categoryId || phone.trim()
  );
  const canCancelService = Boolean(myProvider) || hasFormInput;

  const isFormComplete = useMemo(() => {
    return (
      name.trim().length >= 2 &&
      Boolean(countryCode) &&
      Boolean(governorateId.trim()) &&
      delegation.trim().length >= 2 &&
      Boolean(categoryId.trim()) &&
      phoneIsValid
    );
  }, [name, countryCode, governorateId, delegation, categoryId, phoneIsValid]);

  const phoneHint = useMemo(() => {
    if (selectedCountry?.p) {
      return `+${selectedCountry.p}`;
    }
    if (countryCode === DEFAULT_COUNTRY_CODE) return '+216';
    return '';
  }, [selectedCountry, countryCode]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    try {
      await signInGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.isAnonymous) {
      notify(t.accountGoogleSubtitle, 'error');
      return;
    }
    if (!isFormComplete) {
      notify(t.msgFillAllFields, 'error');
      return;
    }

    const category = categories.find((c) => c.id === categoryId);
    if (!selectedState || !category) {
      notify(t.msgSelectStateAndService, 'error');
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const encoded = encodeProviderLocation({
      country: selectedCountry,
      countryCode,
      state: selectedState,
      city: delegation,
      lang,
    });
    const localizedCategoryName = getCategoryName(category.id, category.name, lang);
    const description =
      lang === 'fr'
        ? `Prestataire ${localizedCategoryName} à ${encoded.descriptionLocation}.`
        : lang === 'en'
          ? `${localizedCategoryName} provider in ${encoded.descriptionLocation}.`
          : `مقدم خدمة ${category.name} في ${encoded.descriptionLocation}.`;

    setSavingProfile(true);
    try {
      const hasEmail = Boolean(user.email && user.email.trim().length >= 3);

      const values = {
        displayName: cleanName,
        categoryId: category.id,
        description,
        governorateId: encoded.governorate.id,
        delegation: encoded.delegation,
        phone: cleanPhone,
        address: encoded.address,
        workingHours: myProvider?.workingHours || '',
        logoUrl: myProvider?.logoUrl || user.photoURL || '',
      };

      if (myProvider && myProvider.ownerId === user.uid) {
        await updateProviderProfile({
          uid: user.uid,
          googleName: user.displayName || cleanName,
          category,
          governorate: encoded.governorate,
          values,
          includePrivate: hasEmail,
        });
        notify(t.msgProfileSaved, 'success');
      } else {
        await registerProviderProfile({
          uid: user.uid,
          email: hasEmail ? user.email || '' : '',
          googleName: user.displayName || cleanName,
          category,
          governorate: encoded.governorate,
          values,
        });
        notify(t.msgAccountCreated, 'success');
      }

      await Promise.all([refreshMyProvider(), refreshPublicData()]);
    } catch (error) {
      notify(parseArabicError(error), 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const clearFormFields = () => {
    setName('');
    setCountryCode(DEFAULT_COUNTRY_CODE);
    setGovernorateId('');
    setDelegation('');
    setCategoryId('');
    setPhone('');
  };

  const handleCancelService = async () => {
    if (user && (myProvider || !user.isAnonymous)) {
      setCancelingService(true);
      try {
        const hasEmail = Boolean(user.email && user.email.trim().length >= 3);
        await deleteProviderDocuments(user.uid, hasEmail, true);
        removeProviderLocally(user.uid);
        setConfirmDelete(false);
        clearFormFields();
        await Promise.all([refreshMyProvider(), refreshPublicData()]);
        notify(t.serviceCanceledMsg, 'info');
      } catch (error) {
        notify(parseArabicError(error), 'error');
      } finally {
        setCancelingService(false);
      }
      return;
    }

    clearFormFields();
    notify(t.formClearedMsg, 'info');
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    const deletedUid = user.uid;
    const hasEmail = Boolean(user.email && user.email.trim().length >= 3);
    setDeletingAccount(true);
    try {
      // ALWAYS remove Firestore provider & services docs first while still authenticated
      await deleteProviderDocuments(deletedUid, hasEmail, true);
      removeProviderLocally(deletedUid);

      const outcome = await deleteCurrentAuthAccount();
      setConfirmDelete(false);
      clearFormFields();
      await refreshPublicData();

      if (outcome === 'deleted') {
        notify(t.msgAccountDeleted, 'info');
      } else {
        notify(t.msgAccountDeleteSignOut, 'info');
      }
      navigate('home');
    } catch (error) {
      notify(parseArabicError(error), 'error');
    } finally {
      setDeletingAccount(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] flex items-center justify-center bg-[#F6F8FB] px-4">
        <p className="text-sm text-[#64748B]">{t.accountChecking}</p>
      </div>
    );
  }

  // Require Google Sign-In for provider account creation & management
  if (!isGoogleUser) {
    return (
      <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] flex items-center justify-center bg-[#F6F8FB] px-4 pt-8 pb-28 md:py-14">
        <div className="w-full max-w-md bg-white border border-[#E6EAF0] rounded-3xl p-7 sm:p-9 shadow-sm text-center space-y-6">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#F5F3FF] border border-[#EDE9FE] flex items-center justify-center">
            <GoogleColorIcon className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
              {t.homeCreateAccountBtn}
            </h1>
            <p className="text-sm text-[#64748B] leading-relaxed">
              {t.accountGoogleSubtitle}
            </p>
          </div>

          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-3 min-h-[52px] px-6 rounded-xl bg-white border border-[#CBD5E1] text-[#0B1E3D] text-base font-bold shadow-sm hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-colors cursor-pointer disabled:opacity-60"
          >
            <GoogleColorIcon className="w-5 h-5" />
            <span>{signingIn ? t.accountOpeningGoogle : t.accountContinueGoogle}</span>
          </button>
        </div>
      </div>
    );
  }

  if (loadingProvider) {
    return (
      <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] flex items-center justify-center bg-[#F6F8FB] px-4">
        <div className="w-full max-w-lg h-96 rounded-3xl bg-white border border-[#E6EAF0] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] flex items-center justify-center bg-[#F6F8FB] px-4 pt-6 pb-28 md:py-12">
      <form
        onSubmit={handleSave}
        className="w-full max-w-lg bg-white border border-[#E6EAF0] rounded-3xl p-6 sm:p-8 shadow-sm space-y-5"
      >
        {/* Connected Google account header */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#F1F5FA]">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || ''}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover border border-[#E6EAF0] shrink-0"
            />
          ) : (
            <span className="w-11 h-11 rounded-full bg-[#F5F3FF] border border-[#EDE9FE] flex items-center justify-center shrink-0">
              <GoogleColorIcon className="w-5 h-5" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-lg font-bold text-[#0B1E3D] truncate">
              {t.homeCreateAccountBtn}
            </h1>
            <p className="text-xs text-[#64748B] truncate" dir="ltr">
              {user?.email}
            </p>
          </div>
        </div>

        {/* 1. الاسم */}
        <div className="space-y-1.5">
          <label
            htmlFor="provider-name"
            className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]"
          >
            <span className="w-6 h-6 rounded-md bg-violet-50 text-violet-600 inline-flex items-center justify-center shrink-0">
              <User className="w-3.5 h-3.5" />
            </span>
            <span>{t.fieldName}</span>
          </label>
          <input
            id="provider-name"
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.fieldNamePlaceholder}
            className="w-full min-h-[48px] px-4 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1E3D] placeholder:text-[#94A3B8] focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        {/* 2. الدولة (250 دولة) */}
        <div className="space-y-1.5">
          <label
            htmlFor="provider-country"
            className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]"
          >
            <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-600 inline-flex items-center justify-center shrink-0">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <span>{t.fieldCountry}</span>
          </label>
          <SearchableSelect
            id="provider-country"
            label={t.fieldCountry}
            value={countryCode}
            options={countryOptions}
            placeholder={t.fieldCountryPlaceholder}
            loading={loadingCountries}
            onChange={(next) => {
              setCountryCode(next);
              setGovernorateId('');
              setDelegation('');
            }}
            icon={<Globe className="w-4 h-4 text-sky-600" />}
          />
        </div>

        {/* 3 & 4. الولاية / المنطقة + المعتمدية / المدينة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="provider-gov"
              className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]"
            >
              <span className="w-6 h-6 rounded-md bg-rose-50 text-rose-500 inline-flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span>{t.fieldGovernorate}</span>
            </label>
            <SearchableSelect
              id="provider-gov"
              label={t.fieldGovernorate}
              value={governorateId}
              options={stateOptions}
              placeholder={countryCode ? t.fieldGovernoratePlaceholder : t.fieldSelectCountryFirst}
              disabled={!countryCode}
              loading={loadingStates}
              onChange={(next) => {
                setGovernorateId(next);
                setDelegation('');
              }}
              icon={<MapPin className="w-4 h-4 text-rose-500" />}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="provider-del"
              className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]"
            >
              <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 inline-flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span>{t.fieldDelegation}</span>
            </label>
            <SearchableSelect
              id="provider-del"
              label={t.fieldDelegation}
              value={delegation}
              options={cityOptions}
              placeholder={selectedState ? t.fieldDelegationPlaceholder : t.fieldSelectGovFirst}
              disabled={!selectedState}
              allowCustom
              onChange={setDelegation}
            />
          </div>
        </div>

        {/* 5. الخدمة (مع أيقونة ملونة أمام كل خدمة) */}
        <div className="space-y-1.5">
          <label
            htmlFor="provider-service"
            className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]"
          >
            <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 inline-flex items-center justify-center shrink-0">
              <Briefcase className="w-3.5 h-3.5" />
            </span>
            <span>{t.fieldService}</span>
          </label>
          <SearchableSelect
            id="provider-service"
            label={t.fieldService}
            value={categoryId}
            options={serviceOptions}
            placeholder={t.fieldServicePlaceholder}
            onChange={setCategoryId}
            icon={<Briefcase className="w-4 h-4 text-amber-600" />}
          />
        </div>

        {/* 6. رقم الهاتف أو الواتساب */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="provider-phone"
              className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]"
            >
              <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 inline-flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span>{t.fieldPhone}</span>
            </label>
            {phoneHint && (
              <span className="text-xs font-semibold text-[#64748B] tabular-nums" dir="ltr">
                {phoneHint}
              </span>
            )}
          </div>
          <input
            id="provider-phone"
            type="tel"
            required
            dir="ltr"
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.fieldPhonePlaceholder}
            className={`w-full min-h-[48px] px-4 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1E3D] placeholder:text-[#94A3B8] focus:border-[#6D28D9] focus:outline-none tabular-nums ${
              lang === 'ar' ? 'text-right' : 'text-left'
            }`}
          />
          {phone.trim().length > 0 && !phoneIsValid && (
            <p className="text-xs text-red-600">{t.fieldPhoneInvalid}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2 space-y-3">
          <button
            type="submit"
            disabled={!isFormComplete || savingProfile || cancelingService || deletingAccount}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-xl bg-[#0B1E3D] text-white text-base font-bold hover:bg-[#132B52] disabled:bg-slate-300 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            <span>{savingProfile ? t.btnSaving : t.btnSave}</span>
          </button>

          <button
            type="button"
            disabled={!canCancelService || cancelingService || savingProfile || deletingAccount}
            onClick={handleCancelService}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-white border border-amber-300 text-amber-800 text-sm font-bold hover:bg-amber-50 disabled:bg-slate-100 disabled:border-[#E6EAF0] disabled:text-slate-400 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <XCircle className="w-4 h-4 shrink-0" />
            <span>{cancelingService ? t.btnCancelingService : t.btnCancelService}</span>
          </button>

          {!confirmDelete ? (
            <button
              type="button"
              disabled={deletingAccount || cancelingService}
              onClick={() => setConfirmDelete(true)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-white border border-red-200 text-red-700 text-sm font-bold hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4 shrink-0" />
              <span>{t.btnDeleteAccount}</span>
            </button>
          ) : (
            <div className="rounded-xl bg-red-50 border border-red-200 p-4 space-y-3 text-center">
              <p className="text-sm font-semibold text-red-800">
                {t.confirmDeleteTitle}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={deletingAccount}
                  onClick={handleDeleteAccount}
                  className="min-h-[42px] rounded-lg bg-red-700 text-white text-xs sm:text-sm font-bold hover:bg-red-800 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {deletingAccount ? t.confirmDeleteDeleting : t.confirmDeleteYes}
                </button>
                <button
                  type="button"
                  disabled={deletingAccount}
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[42px] rounded-lg bg-white border border-[#E6EAF0] text-[#0B1E3D] text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {t.confirmDeleteNo}
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            disabled={deletingAccount || cancelingService}
            onClick={signOut}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-white border border-[#CBD5E1] text-[#0B1E3D] text-sm font-bold hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{t.btnSignOut}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

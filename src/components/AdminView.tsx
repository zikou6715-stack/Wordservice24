import React, { useCallback, useEffect, useState } from 'react';
import {
  Shield,
  CheckCircle2,
  XCircle,
  Trash2,
  Plus,
  RefreshCw,
  ArrowRight,
  Ban,
  Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  adminDeleteCategory,
  adminFetchAllProviders,
  adminFetchAllServices,
  adminSaveCategory,
  adminSaveGovernorate,
  adminSetProviderStatus,
  deleteProviderDocuments,
  deleteServiceListing,
} from '../lib/firestoreService';
import { getCategoryName, getGovernorateLabel } from '../lib/categoryTranslations';
import { parseArabicError } from '../lib/firebase';
import { ICON_KEY_OPTIONS } from '../lib/categoryIcons';
import { slugifyId } from '../lib/validation';
import { getTotalDelegationsCount } from '../data/tunisiaLocations';
import {
  ProviderProfile,
  STATUS_LABELS,
  ServiceListing,
  VerificationStatus,
} from '../types';

type AdminTab = 'providers' | 'services' | 'categories' | 'governorates';

export function AdminView() {
  const {
    user,
    isAdmin,
    firebaseReady,
    categories,
    governorates,
    refreshPublicData,
    removeProviderLocally,
    navigate,
    notify,
    lang,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('providers');
  const [allProviders, setAllProviders] = useState<ProviderProfile[]>([]);
  const [allServices, setAllServices] = useState<ServiceListing[]>([]);
  const [loading, setLoading] = useState(false);
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingProviderId, setDeletingProviderId] = useState<string | null>(null);

  // Category creation state
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catIcon, setCatIcon] = useState('wrench');
  const [catPopular, setCatPopular] = useState(false);

  // Delegation addition state
  const [selectedGovId, setSelectedGovId] = useState(governorates[0]?.id || 'tunis');
  const [newDelegationName, setNewDelegationName] = useState('');

  const loadAdminData = useCallback(async () => {
    if (!firebaseReady || !isAdmin) return;
    setLoading(true);
    try {
      const [provs, svcs] = await Promise.all([
        adminFetchAllProviders(),
        adminFetchAllServices(),
      ]);
      setAllProviders(provs);
      setAllServices(svcs);
    } catch (error) {
      notify(parseArabicError(error), 'error');
    } finally {
      setLoading(false);
    }
  }, [firebaseReady, isAdmin, notify]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  if (!user || !isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6 text-center">
        <div className="rounded-2xl border border-[#E6EAF0] bg-white p-8 space-y-4">
          <div className="mx-auto w-12 h-12 rounded-xl bg-red-50 text-red-700 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#0B1E3D]">
            وصول مقيّد للمسؤولين فقط
          </h1>
          <p className="text-sm text-[#64748B] leading-relaxed">
            هذه الصفحة مخصصة لمسؤولي المنصة المعتمدين في قاعدة البيانات ولا يمكن الوصول إليها من الحسابات العادية.
          </p>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0B1E3D] text-white text-sm font-medium cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى الرئيسية</span>
          </button>
        </div>
      </div>
    );
  }

  const pendingCount = allProviders.filter((p) => p.verificationStatus === 'pending').length;
  const approvedCount = allProviders.filter((p) => p.verificationStatus === 'approved').length;
  const rejectedCount = allProviders.filter((p) => p.verificationStatus === 'rejected').length;
  const totalDelegations = getTotalDelegationsCount(governorates);

  const handleStatusChange = async (providerId: string, status: VerificationStatus) => {
    try {
      await adminSetProviderStatus(providerId, status, reviewNotes[providerId] || '');
      const statusMsg =
        status === 'rejected'
          ? 'تم حظر مقدم الخدمة وإخفاؤه من البحث.'
          : `تم تحديث حالة مقدم الخدمة إلى «${STATUS_LABELS[status]}».`;
      notify(statusMsg, 'success');
      await Promise.all([loadAdminData(), refreshPublicData()]);
    } catch (error) {
      notify(parseArabicError(error), 'error');
    }
  };

  const handleDeleteProvider = async (providerId: string) => {
    setDeletingProviderId(providerId);
    try {
      await deleteProviderDocuments(providerId, true, true);
      removeProviderLocally(providerId);
      setAllProviders((prev) => prev.filter((p) => p.id !== providerId));
      setAllServices((prev) =>
        prev.filter((s) => s.providerId !== providerId && s.ownerId !== providerId)
      );
      setConfirmDeleteId(null);
      notify('تم حذف مقدم الخدمة وجميع إعلاناته نهائياً من الموقع والبحث.', 'success');
      await refreshPublicData();
    } catch (error) {
      notify(parseArabicError(error), 'error');
    } finally {
      setDeletingProviderId(null);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (catName.trim().length < 2) {
      notify('يرجى إدخال اسم الفئة.', 'error');
      return;
    }
    try {
      await adminSaveCategory({
        id: slugifyId(catName) || `cat-${Date.now()}`,
        name: catName.trim(),
        description: catDesc.trim() || 'خدمات متخصصة ومعتمدة في هذا المجال.',
        iconKey: catIcon,
        order: categories.length + 1,
        popular: catPopular,
      });
      setCatName('');
      setCatDesc('');
      setCatPopular(false);
      notify('تم حفظ الفئة بنجاح.', 'success');
      await refreshPublicData();
    } catch (error) {
      notify(parseArabicError(error), 'error');
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    try {
      await adminDeleteCategory(categoryId);
      notify('تم حذف الفئة.', 'success');
      await refreshPublicData();
    } catch (error) {
      notify(parseArabicError(error), 'error');
    }
  };

  const handleAddDelegation = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDelegationName.trim();
    if (trimmed.length < 2) return;
    const gov = governorates.find((g) => g.id === selectedGovId);
    if (!gov) return;
    if (gov.delegations.includes(trimmed)) {
      notify('هذه المعتمدية موجودة مسبقاً في هذه الولاية.', 'info');
      return;
    }
    try {
      await adminSaveGovernorate({
        ...gov,
        delegations: [...gov.delegations, trimmed],
      });
      setNewDelegationName('');
      notify(`تمت إضافة معتمدية «${trimmed}» إلى ولاية ${gov.name}.`, 'success');
      await refreshPublicData();
    } catch (error) {
      notify(parseArabicError(error), 'error');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10 space-y-6 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D] flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#6D28D9]" />
            <span>لوحة الإدارة</span>
          </h1>
          <p className="text-sm text-[#64748B]">
            مراجعة طلبات الانضمام، إدارة الخدمات، الفئات، والولايات والمعتمديات.
          </p>
        </div>
        <button
          type="button"
          onClick={loadAdminData}
          disabled={loading}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl border border-[#E6EAF0] bg-white text-sm font-medium text-[#0B1E3D] hover:bg-[#F6F8FB] cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>تحديث البيانات</span>
        </button>
      </div>

      {/* Real Platform Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="rounded-2xl bg-[#F6F8FB] border border-[#E6EAF0] p-4 md:p-5">
          <p className="text-xs text-[#64748B]">طلبات قيد المراجعة</p>
          <p className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D] tabular-nums mt-1">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-2xl bg-[#F6F8FB] border border-[#E6EAF0] p-4 md:p-5">
          <p className="text-xs text-[#64748B]">مقدمو الخدمات المعتمدون</p>
          <p className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D] tabular-nums mt-1">
            {approvedCount}
          </p>
        </div>
        <div className="rounded-2xl bg-[#F6F8FB] border border-[#E6EAF0] p-4 md:p-5">
          <p className="text-xs text-[#64748B]">إجمالي الخدمات</p>
          <p className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D] tabular-nums mt-1">
            {allServices.length}
          </p>
        </div>
        <div className="rounded-2xl bg-[#F6F8FB] border border-[#E6EAF0] p-4 md:p-5">
          <p className="text-xs text-[#64748B]">الولايات / المعتمديات</p>
          <p className="font-display text-2xl md:text-3xl font-bold text-[#0B1E3D] tabular-nums mt-1">
            {governorates.length} / {totalDelegations}
          </p>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#F6F8FB] rounded-xl overflow-x-auto border border-[#E6EAF0]">
        {(
          [
            { id: 'providers', label: `مقدمو الخدمات (${allProviders.length})` },
            { id: 'services', label: `الخدمات (${allServices.length})` },
            { id: 'categories', label: `الفئات (${categories.length})` },
            { id: 'governorates', label: `الولايات (${governorates.length})` },
          ] as { id: AdminTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-[40px] px-4 rounded-lg text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              tab === item.id
                ? 'bg-white text-[#0B1E3D] shadow-sm'
                : 'text-[#64748B] hover:text-[#0B1E3D]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'providers' && (
        <section className="space-y-3">
          {allProviders.length === 0 ? (
            <div className="rounded-2xl border border-[#E6EAF0] bg-white p-8 text-center text-sm text-[#64748B]">
              لا توجد طلبات تسجيل مقدمي خدمات في قاعدة البيانات حالياً.
            </div>
          ) : (
            allProviders.map((prov) => (
              <div
                key={prov.id}
                className="bg-white border border-[#E6EAF0] rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-[#64748B] flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#0B1E3D]">
                        الحالة: {STATUS_LABELS[prov.verificationStatus]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getCategoryName(prov.categoryId, prov.categoryName, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {getGovernorateLabel(prov.governorateId, prov.governorateName, lang)} —{' '}
                        {prov.delegation}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B1E3D]">
                      {prov.displayName}
                    </h3>
                    <p className="text-sm text-[#475569]">{prov.description}</p>
                    {prov.phonePublic && prov.phonePublic !== '00000000' && (
                      <a
                        href={`tel:${prov.phonePublic.replace(/\s+/g, '')}`}
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1E3D] hover:text-[#6D28D9] pt-1 tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>{prov.phonePublic}</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-3 border-t border-[#E6EAF0]">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <input
                      type="text"
                      value={reviewNotes[prov.id] ?? prov.reviewNote ?? ''}
                      onChange={(e) =>
                        setReviewNotes((prev) => ({ ...prev, [prov.id]: e.target.value }))
                      }
                      placeholder="ملاحظة المراجعة أو سبب الحظر (اختياري)..."
                      className="flex-1 min-h-[42px] px-3 rounded-xl border border-[#E6EAF0] text-sm focus:border-[#6D28D9] focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStatusChange(prov.id, 'approved')}
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>اعتماد</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(prov.id, 'rejected')}
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-amber-600 text-white text-sm font-medium hover:bg-amber-700 cursor-pointer"
                      >
                        <Ban className="w-4 h-4" />
                        <span>حظر / رفض</span>
                      </button>
                      {confirmDeleteId !== prov.id && (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(prov.id)}
                          disabled={deletingProviderId === prov.id}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-white border border-red-200 text-red-700 text-sm font-medium hover:bg-red-50 cursor-pointer disabled:opacity-60"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>حذف نهائي</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {confirmDeleteId === prov.id && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm font-semibold text-red-800">
                        هل تريد بالتأكيد حذف «{prov.displayName}» وجميع خدماته نهائياً؟
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={deletingProviderId === prov.id}
                          onClick={() => handleDeleteProvider(prov.id)}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-lg bg-red-700 text-white text-xs sm:text-sm font-bold hover:bg-red-800 cursor-pointer disabled:opacity-60"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>
                            {deletingProviderId === prov.id ? 'جارٍ الحذف...' : 'تأكيد الحذف'}
                          </span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingProviderId === prov.id}
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[38px] px-4 rounded-lg bg-white border border-[#E6EAF0] text-[#0B1E3D] text-xs sm:text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                        >
                          تراجع
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          {rejectedCount > 0 && (
            <p className="text-xs text-[#64748B] tabular-nums">
              عدد الطلبات المرفوضة: {rejectedCount}
            </p>
          )}
        </section>
      )}

      {tab === 'services' && (
        <section className="space-y-3">
          {allServices.length === 0 ? (
            <div className="rounded-2xl border border-[#E6EAF0] bg-white p-8 text-center text-sm text-[#64748B]">
              لا توجد خدمات منشورة في قاعدة البيانات حالياً.
            </div>
          ) : (
            allServices.map((svc) => (
              <div
                key={svc.id}
                className="bg-white border border-[#E6EAF0] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs text-[#64748B]">
                    {svc.providerName} · {svc.categoryName} · {svc.governorateName} — {svc.delegation}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#0B1E3D]">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#475569] line-clamp-2">{svc.description}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await deleteServiceListing(svc.id);
                      notify('تمت إزالة الخدمة بنجاح.', 'success');
                      await Promise.all([loadAdminData(), refreshPublicData()]);
                    } catch (error) {
                      notify(parseArabicError(error), 'error');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl border border-red-200 text-sm font-medium text-red-700 hover:bg-red-50 shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>إزالة الإعلان</span>
                </button>
              </div>
            ))
          )}
        </section>
      )}

      {tab === 'categories' && (
        <section className="space-y-6">
          <form
            onSubmit={handleAddCategory}
            className="bg-[#F6F8FB] border border-[#E6EAF0] rounded-2xl p-5 space-y-4"
          >
            <h2 className="font-display font-bold text-base text-[#0B1E3D]">
              إضافة فئة خدمة جديدة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="اسم الفئة"
                className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#E6EAF0] text-sm focus:border-[#6D28D9] focus:outline-none"
              />
              <select
                value={catIcon}
                onChange={(e) => setCatIcon(e.target.value)}
                className="min-h-[44px] px-3 rounded-xl bg-white border border-[#E6EAF0] text-sm focus:border-[#6D28D9] focus:outline-none"
              >
                {ICON_KEY_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-2 text-sm text-[#0B1E3D] px-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={catPopular}
                  onChange={(e) => setCatPopular(e.target.checked)}
                  className="w-4 h-4 accent-[#6D28D9]"
                />
                <span>إظهار ضمن الأكثر طلباً</span>
              </label>
            </div>
            <input
              type="text"
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="وصف مختصر للفئة"
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#E6EAF0] text-sm focus:border-[#6D28D9] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-xl bg-[#0B1E3D] text-white text-sm font-medium hover:bg-[#132B52] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>حفظ الفئة</span>
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white border border-[#E6EAF0] rounded-xl p-4 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm text-[#0B1E3D]">{cat.name}</h3>
                  <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{cat.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat.id)}
                  aria-label={`حذف ${cat.name}`}
                  className="w-9 h-9 rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'governorates' && (
        <section className="space-y-6">
          <form
            onSubmit={handleAddDelegation}
            className="bg-[#F6F8FB] border border-[#E6EAF0] rounded-2xl p-5 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end"
          >
            <div className="space-y-1.5 flex-1">
              <label className="block text-xs font-semibold text-[#475569]">
                اختر الولاية
              </label>
              <select
                value={selectedGovId}
                onChange={(e) => setSelectedGovId(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#E6EAF0] text-sm"
              >
                {governorates.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.delegations.length})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5 flex-1">
              <label className="block text-xs font-semibold text-[#475569]">
                اسم المعتمدية الجديدة
              </label>
              <input
                type="text"
                required
                value={newDelegationName}
                onChange={(e) => setNewDelegationName(e.target.value)}
                placeholder="أدخل الاسم الرسمي للمعتمدية"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#E6EAF0] text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0B1E3D] text-white text-sm font-medium cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة معتمدية</span>
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {governorates.map((gov) => (
              <div
                key={gov.id}
                className="bg-white border border-[#E6EAF0] rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-sm text-[#0B1E3D]">{gov.name}</h3>
                  <span className="text-xs text-[#64748B] tabular-nums">
                    {gov.delegations.length} معتمدية
                  </span>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {gov.delegations.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface SelectOption {
  value: string;
  label: string;
  /** Secondary text shown inline/subtly (e.g. calling code or state count) */
  meta?: string;
  /** Extra keywords matched during search (e.g. Arabic/French/English names) */
  searchText?: string;
  /** Leading short text such as a flag emoji */
  prefix?: string;
  /** Leading colorful React icon (e.g. <ServiceIcon />) */
  icon?: React.ReactNode;
  /** Group header style (still fully selectable) */
  isGroup?: boolean;
  /** Indented child item beneath a group */
  indented?: boolean;
}

interface SearchableSelectProps {
  id?: string;
  label: string;
  value: string;
  options: SelectOption[];
  placeholder: string;
  /** Optional selectable "all / clear" top option with value "" */
  emptyOptionLabel?: string;
  disabled?: boolean;
  loading?: boolean;
  allowCustom?: boolean;
  onChange: (value: string) => void;
  /** Optional icon inside trigger button */
  icon?: React.ReactNode;
}

const MAX_RENDERED_ITEMS = 100;

export function SearchableSelect({
  id,
  label,
  value,
  options,
  placeholder,
  emptyOptionLabel,
  disabled = false,
  loading = false,
  allowCustom = false,
  onChange,
  icon,
}: SearchableSelectProps) {
  const { lang, t } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) || null,
    [options, value]
  );

  const displayLabel = useMemo(() => {
    if (loading) return t.pickerLoading;
    if (selectedOption) {
      return selectedOption.prefix
        ? `${selectedOption.prefix} ${selectedOption.label}`
        : selectedOption.label;
    }
    if (value && allowCustom) return value;
    if (!value && emptyOptionLabel) return emptyOptionLabel;
    return '';
  }, [loading, selectedOption, value, allowCustom, emptyOptionLabel, t.pickerLoading]);

  const activeTriggerIcon = selectedOption?.icon || icon;

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => {
      const target = `${opt.label} ${opt.searchText || ''} ${opt.meta || ''}`.toLowerCase();
      return target.includes(q);
    });
  }, [options, query]);

  const visibleOptions = filteredOptions.slice(0, MAX_RENDERED_ITEMS);
  const trimmedQuery = query.trim();
  const showCustomButton =
    allowCustom &&
    trimmedQuery.length >= 2 &&
    !options.some((opt) => opt.value.toLowerCase() === trimmedQuery.toLowerCase());

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
    setQuery('');
  };

  return (
    <>
      <button
        id={id}
        type="button"
        disabled={disabled || loading}
        onClick={() => {
          if (disabled || loading) return;
          setQuery('');
          setOpen(true);
        }}
        className={`w-full min-h-[48px] px-4 rounded-xl border border-[#CBD5E1] bg-white text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D28D9] disabled:bg-slate-100 disabled:border-[#E6EAF0] disabled:text-[#94A3B8] disabled:cursor-not-allowed hover:border-[#94A3B8] ${
          lang === 'ar' ? 'text-right' : 'text-left'
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0 flex-1">
          {activeTriggerIcon && <span className="shrink-0 flex items-center">{activeTriggerIcon}</span>}
          <span
            className={`truncate ${
              displayLabel ? 'text-[#0B1E3D] font-medium' : 'text-[#94A3B8]'
            }`}
          >
            {displayLabel || placeholder}
          </span>
        </span>
        <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#071327]/50 backdrop-blur-[2px] md:p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full md:max-w-md bg-white rounded-t-3xl md:rounded-2xl shadow-2xl border border-[#E6EAF0] flex flex-col max-h-[82svh] md:max-h-[75vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile drag handle */}
            <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
              <span className="w-10 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
            </div>

            {/* Header */}
            <div className="px-5 pt-3 md:pt-4 pb-3 border-b border-[#E6EAF0] space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-base font-bold text-[#0B1E3D] truncate">
                  {label}
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t.pickerClose}
                  className="w-9 h-9 rounded-xl bg-[#F6F8FB] hover:bg-slate-200 text-[#475569] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative">
                <Search
                  className={`w-4 h-4 text-[#64748B] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                    lang === 'ar' ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.pickerSearchPlaceholder}
                  className={`w-full min-h-[44px] rounded-xl bg-[#F6F8FB] border border-[#E6EAF0] text-sm text-[#0B1E3D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#6D28D9] focus:outline-none ${
                    lang === 'ar' ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                  }`}
                />
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto flex-1 pb-safe">
              {emptyOptionLabel && !trimmedQuery && (
                <button
                  type="button"
                  onClick={() => handleSelect('')}
                  className={`w-full min-h-[48px] px-5 py-2.5 border-b border-[#F1F5FA] flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                    value === ''
                      ? 'bg-[#F5F3FF] text-[#6D28D9] font-bold'
                      : 'text-[#0B1E3D] hover:bg-[#F6F8FB]'
                  } ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                >
                  <span className="truncate">{emptyOptionLabel}</span>
                  {value === '' && <Check className="w-4 h-4 shrink-0" />}
                </button>
              )}

              {showCustomButton && (
                <button
                  type="button"
                  onClick={() => handleSelect(trimmedQuery)}
                  className={`w-full min-h-[48px] px-5 py-2.5 border-b border-[#E6EAF0] bg-[#F5F3FF] text-[#6D28D9] text-sm font-bold flex items-center justify-between gap-2 hover:bg-[#EDE9FE] transition-colors cursor-pointer ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                >
                  <span className="truncate">
                    {t.pickerUseCustom}: {trimmedQuery}
                  </span>
                  <Check className="w-4 h-4 shrink-0" />
                </button>
              )}

              {visibleOptions.length > 0 ? (
                visibleOptions.map((opt) => {
                  const active = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={`w-full min-h-[50px] px-5 py-2.5 border-b border-[#F1F5FA] flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F5F3FF] text-[#6D28D9] font-bold'
                          : opt.isGroup
                            ? 'bg-[#F8FAFC] text-[#0B1E3D] font-bold hover:bg-[#F1F5FA]'
                            : 'text-[#1E293B] hover:bg-[#F6F8FB]'
                      } ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      <span
                        className={`flex items-center gap-2.5 min-w-0 flex-1 ${
                          opt.indented ? (lang === 'ar' ? 'pr-3' : 'pl-3') : ''
                        }`}
                      >
                        {opt.icon && <span className="shrink-0 flex items-center">{opt.icon}</span>}
                        {opt.prefix && (
                          <span className="text-base leading-none shrink-0" aria-hidden="true">
                            {opt.prefix}
                          </span>
                        )}
                        <span className="truncate">{opt.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        {opt.meta && (
                          <span className="text-xs text-[#64748B] tabular-nums" dir="ltr">
                            {opt.meta}
                          </span>
                        )}
                        {active && <Check className="w-4 h-4 text-[#6D28D9]" />}
                      </span>
                    </button>
                  );
                })
              ) : (
                !showCustomButton && (
                  <div className="px-5 py-10 text-center text-sm text-[#64748B]">
                    {t.pickerNoResults}
                  </div>
                )
              )}

              {filteredOptions.length > MAX_RENDERED_ITEMS && (
                <div className="px-5 py-3 text-center text-xs text-[#64748B] bg-[#F8FAFC] tabular-nums">
                  {MAX_RENDERED_ITEMS} / {filteredOptions.length} — {t.pickerSearchPlaceholder}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

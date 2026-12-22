import { VALIDATION_LIMITS } from '../types';

const idRegex = new RegExp(VALIDATION_LIMITS.ID_REGEX);
const phoneRegex = new RegExp(VALIDATION_LIMITS.PHONE_REGEX);
const urlRegex = new RegExp(VALIDATION_LIMITS.URL_REGEX);

export function isValidId(id: string): boolean {
  return typeof id === 'string' && id.length > 0 && id.length <= VALIDATION_LIMITS.MAX_ID_LEN && idRegex.test(id);
}

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function sanitizeKeywords(raw: string): string[] {
  return raw
    .split(/[،,\n]+/)
    .map((item) => item.trim().slice(0, VALIDATION_LIMITS.MAX_KEYWORD_LEN))
    .filter((item) => item.length > 0)
    .slice(0, VALIDATION_LIMITS.MAX_KEYWORDS);
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.trim();
  return cleaned.length >= 8 && cleaned.length <= VALIDATION_LIMITS.MAX_PHONE_LEN && phoneRegex.test(cleaned);
}

export function isValidHttpsUrl(url: string): boolean {
  const cleaned = url.trim();
  if (!cleaned) return true;
  return cleaned.length <= VALIDATION_LIMITS.MAX_URL_LEN && urlRegex.test(cleaned);
}

export function slugifyId(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  if (base.length > 0 && idRegex.test(base)) {
    return base;
  }
  return `item-${Date.now().toString(36)}`;
}

export interface ProviderFormValues {
  displayName: string;
  categoryId: string;
  description: string;
  governorateId: string;
  delegation: string;
  phone: string;
  address: string;
  workingHours: string;
  logoUrl: string;
}

export function validateProviderForm(values: ProviderFormValues): string | null {
  const name = values.displayName.trim();
  if (name.length < 2) return 'يرجى إدخال الاسم الكامل أو اسم النشاط التجاري.';
  if (name.length > VALIDATION_LIMITS.MAX_NAME_LEN) {
    return `يجب ألا يتجاوز الاسم ${VALIDATION_LIMITS.MAX_NAME_LEN} حرفاً.`;
  }
  if (!values.categoryId.trim()) return 'يرجى اختيار فئة الخدمة.';
  const desc = values.description.trim();
  if (desc.length < 15) return 'يرجى كتابة وصف واضح للخدمات لا يقل عن 15 حرفاً.';
  if (desc.length > VALIDATION_LIMITS.MAX_DESC_LEN) {
    return `يجب ألا يتجاوز الوصف ${VALIDATION_LIMITS.MAX_DESC_LEN} حرفاً.`;
  }
  if (!values.governorateId.trim()) return 'يرجى اختيار الولاية.';
  if (!values.delegation.trim()) return 'يرجى اختيار المعتمدية.';
  if (!isValidPhone(values.phone)) return 'يرجى إدخال رقم هاتف تونسي أو دولي صحيح.';
  const address = values.address.trim();
  if (address.length < 4) return 'يرجى إدخال عنوان النشاط أو مقر تقديم الخدمة.';
  if (address.length > VALIDATION_LIMITS.MAX_ADDRESS_LEN) {
    return `يجب ألا يتجاوز العنوان ${VALIDATION_LIMITS.MAX_ADDRESS_LEN} حرفاً.`;
  }
  if (values.workingHours.trim().length > VALIDATION_LIMITS.MAX_HOURS_LEN) {
    return `يجب ألا تتجاوز أوقات العمل ${VALIDATION_LIMITS.MAX_HOURS_LEN} حرفاً.`;
  }
  if (!isValidHttpsUrl(values.logoUrl)) {
    return 'يجب أن يبدأ رابط الشعار أو الصورة ببروتوكول https:// الصحيح.';
  }
  return null;
}

export interface ServiceFormValues {
  title: string;
  description: string;
  categoryId: string;
  governorateId: string;
  delegation: string;
  keywordsText: string;
  workingHours: string;
  priceHint: string;
}

export function validateServiceForm(values: ServiceFormValues): string | null {
  const title = values.title.trim();
  if (title.length < 3) return 'يرجى إدخال عنوان الخدمة (3 أحرف على الأقل).';
  if (title.length > VALIDATION_LIMITS.MAX_TITLE_LEN) {
    return `يجب ألا يتجاوز عنوان الخدمة ${VALIDATION_LIMITS.MAX_TITLE_LEN} حرفاً.`;
  }
  if (!values.categoryId.trim()) return 'يرجى اختيار فئة الخدمة.';
  const desc = values.description.trim();
  if (desc.length < 15) return 'يرجى إدخال وصف مفصل للخدمة (15 حرفاً على الأقل).';
  if (desc.length > VALIDATION_LIMITS.MAX_DESC_LEN) {
    return `يجب ألا يتجاوز وصف الخدمة ${VALIDATION_LIMITS.MAX_DESC_LEN} حرفاً.`;
  }
  if (!values.governorateId.trim()) return 'يرجى اختيار الولاية.';
  if (!values.delegation.trim()) return 'يرجى اختيار المعتمدية.';
  if (values.workingHours.trim().length > VALIDATION_LIMITS.MAX_HOURS_LEN) {
    return `يجب ألا تتجاوز أوقات العمل ${VALIDATION_LIMITS.MAX_HOURS_LEN} حرفاً.`;
  }
  if (values.priceHint.trim().length > VALIDATION_LIMITS.MAX_PRICE_LEN) {
    return `يجب ألا تتجاوز معلومة السعر ${VALIDATION_LIMITS.MAX_PRICE_LEN} حرفاً.`;
  }
  return null;
}

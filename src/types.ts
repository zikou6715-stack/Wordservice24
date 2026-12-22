export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export type AppLanguage = 'ar' | 'fr' | 'en';
export type FontScale = 'small' | 'normal' | 'large';

export type AppView =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'providers'
  | 'provider-detail'
  | 'governorates'
  | 'account'
  | 'settings'
  | 'admin';

export interface Governorate {
  id: string;
  name: string;
  code: string;
  region: string;
  delegations: string[];
  order: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  iconKey: string;
  order: number;
  popular?: boolean;
  group?: string;
}

export interface ProviderProfile {
  id: string;
  ownerId: string;
  displayName: string;
  categoryId: string;
  categoryName: string;
  description: string;
  governorateId: string;
  governorateName: string;
  delegation: string;
  workingHours?: string;
  logoUrl?: string;
  phonePublic?: string;
  addressPublic?: string;
  verificationStatus: VerificationStatus;
  reviewNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProviderPrivateInfo {
  ownerId: string;
  email: string;
  googleName: string;
  phone: string;
  address: string;
  updatedAt?: unknown;
}

export interface ServiceListing {
  id: string;
  providerId: string;
  ownerId: string;
  providerName: string;
  providerVerified: boolean;
  title: string;
  description: string;
  keywords: string[];
  categoryId: string;
  categoryName: string;
  governorateId: string;
  governorateName: string;
  delegation: string;
  workingHours?: string;
  contactPhone?: string;
  address?: string;
  priceHint?: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SearchFilters {
  query: string;
  categoryId: string;
  countryCode?: string;
  governorateId: string;
  delegation: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export const STATUS_LABELS: Record<VerificationStatus, string> = {
  pending: 'قيد المراجعة',
  approved: 'معتمد',
  rejected: 'مرفوض',
};

export const VALIDATION_LIMITS = {
  ID_REGEX: '^[a-zA-Z0-9_\\-]+$',
  PHONE_REGEX: '^[+0-9\\s\\-()]{8,20}$',
  URL_REGEX: '^https://[^\\s]+$',
  MAX_ID_LEN: 128,
  MAX_NAME_LEN: 120,
  MAX_TITLE_LEN: 140,
  MAX_DESC_LEN: 1500,
  MAX_ADDRESS_LEN: 240,
  MAX_HOURS_LEN: 160,
  MAX_PRICE_LEN: 80,
  MAX_NOTE_LEN: 500,
  MAX_URL_LEN: 500,
  MAX_KEYWORDS: 10,
  MAX_KEYWORD_LEN: 40,
  MAX_DELEGATIONS: 30,
  MAX_EMAIL_LEN: 180,
  MAX_PHONE_LEN: 20,
} as const;

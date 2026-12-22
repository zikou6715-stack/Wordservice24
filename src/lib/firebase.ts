import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  signOut as firebaseSignOut,
  deleteUser,
  setPersistence,
  browserLocalPersistence,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  type Firestore,
} from 'firebase/firestore';

export const TARGET_FIREBASE_PROJECT_ID = 'khadmet-tounes';
export const BOOTSTRAP_ADMIN_EMAIL = 'zikou6715@gmail.com';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDmXSzLWAFM9qtvTrwISgV6vPZl9QqaFAU',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'khadmet-tounes.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'khadmet-tounes',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'khadmet-tounes.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '661932631776',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:661932631776:web:9da7be0f749d14dd405285',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-N109K1PWHE',
};

const databaseId = (import.meta.env.VITE_FIREBASE_DATABASE_ID || '').trim();

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.projectId
);

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

if (isFirebaseConfigured) {
  appInstance = initializeApp(firebaseConfig);
  authInstance = getAuth(appInstance);
  setPersistence(authInstance, browserLocalPersistence).catch(() => {
    // Fallback to default persistence if storage is restricted
  });
  dbInstance = databaseId ? getFirestore(appInstance, databaseId) : getFirestore(appInstance);
}

export const firebaseApp = appInstance;
export const auth = authInstance;
export const db = dbInstance;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth?.currentUser ?? null;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid ?? null,
      email: currentUser?.email ?? null,
      emailVerified: currentUser?.emailVerified ?? null,
      isAnonymous: currentUser?.isAnonymous ?? null,
      tenantId: currentUser?.tenantId ?? null,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  if (!db) return false;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('يرجى التحقق من إعدادات اتصال Firebase.');
      return false;
    }
    return true;
  }
}

export async function signInWithGoogleAccount(): Promise<User> {
  if (!auth) {
    throw new Error('FIREBASE_NOT_CONFIGURED');
  }
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signInAnonymouslyAccount(): Promise<User> {
  if (!auth) {
    throw new Error('FIREBASE_NOT_CONFIGURED');
  }
  const result = await signInAnonymously(auth);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  if (!auth) return;
  await firebaseSignOut(auth);
}

export async function deleteCurrentAuthAccount(): Promise<'deleted' | 'signed_out'> {
  if (!auth?.currentUser) return 'signed_out';
  try {
    await deleteUser(auth.currentUser);
    return 'deleted';
  } catch (error) {
    const raw = error instanceof Error ? error.message : String(error);
    if (raw.includes('auth/requires-recent-login')) {
      await firebaseSignOut(auth);
      return 'signed_out';
    }
    throw error;
  }
}

export function parseArabicError(
  error: unknown,
  langOverride?: 'ar' | 'fr' | 'en'
): string {
  const raw = error instanceof Error ? error.message : String(error);
  const docLang =
    typeof document !== 'undefined' ? document.documentElement.lang : 'ar';
  const lang: 'ar' | 'fr' | 'en' =
    langOverride || (docLang === 'fr' || docLang === 'en' ? docLang : 'ar');

  if (raw === 'FIREBASE_NOT_CONFIGURED') {
    if (lang === 'fr') return 'La configuration du projet Firebase est incomplète.';
    if (lang === 'en') return 'Firebase project configuration is incomplete.';
    return 'إعدادات مشروع Firebase غير مكتملة.';
  }
  if (raw.includes('auth/popup-closed-by-user')) {
    if (lang === 'fr') return 'La fenêtre de connexion a été fermée avant la fin.';
    if (lang === 'en') return 'Sign-in window was closed before completing.';
    return 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.';
  }
  if (raw.includes('auth/popup-blocked')) {
    if (lang === 'fr')
      return 'Le navigateur a bloqué la fenêtre de connexion. Veuillez autoriser les pop-ups puis réessayer.';
    if (lang === 'en')
      return 'Your browser blocked the sign-in popup. Please allow popups and try again.';
    return 'قام المتصفح بحظر نافذة تسجيل الدخول. يرجى السماح بالنوافذ المنبثقة ثم إعادة المحاولة.';
  }
  if (raw.includes('auth/unauthorized-domain')) {
    const host =
      typeof window !== 'undefined' && window.location?.hostname
        ? window.location.hostname
        : '';
    if (lang === 'fr')
      return host
        ? `Ajoutez exactement « ${host} » dans Authorized domains (Firebase Authentication) pour le projet khadmet-tounes.`
        : 'Ajoutez le domaine de ce site dans Authorized domains (Firebase Authentication) pour le projet khadmet-tounes.';
    if (lang === 'en')
      return host
        ? `Add exactly "${host}" to Authorized domains inside Firebase Authentication for project khadmet-tounes.`
        : 'Add this site domain to Authorized domains inside Firebase Authentication for project khadmet-tounes.';
    return host
      ? `يجب إضافة النطاق التالي بالضبط: ${host} داخل Authorized domains في Firebase Authentication لمشروع khadmet-tounes.`
      : 'يجب إضافة نطاق هذا الموقع في Authorized domains داخل Firebase Authentication لمشروع khadmet-tounes.';
  }
  if (raw.includes('auth/operation-not-allowed') || raw.includes('auth/admin-restricted-operation')) {
    if (lang === 'fr')
      return 'Veuillez activer la connexion Google dans Firebase Authentication pour le projet khadmet-tounes.';
    if (lang === 'en')
      return 'Please enable Google Sign-In inside Firebase Authentication for project khadmet-tounes.';
    return 'يرجى تفعيل تسجيل الدخول بحساب Google داخل Firebase Authentication لمشروع khadmet-tounes.';
  }
  if (raw.includes('auth/configuration-not-found')) {
    if (lang === 'fr')
      return 'Veuillez vérifier la configuration Firebase Authentication du projet khadmet-tounes.';
    if (lang === 'en')
      return 'Please check Firebase Authentication settings for project khadmet-tounes.';
    return 'يرجى التحقق من إعدادات Firebase Authentication لمشروع khadmet-tounes.';
  }
  if (raw.includes('auth/api-key-not-valid')) {
    if (lang === 'fr')
      return 'Clé API Firebase invalide. Vérifiez qu’elle correspond au projet khadmet-tounes.';
    if (lang === 'en')
      return 'Invalid Firebase API key. Please verify it matches project khadmet-tounes.';
    return 'مفتاح Firebase API غير صالح. يرجى التأكد من مطابقة القيم مع مشروع khadmet-tounes.';
  }
  if (raw.includes('Missing or insufficient permissions') || raw.includes('PERMISSION_DENIED')) {
    if (lang === 'fr')
      return 'Autorisations insuffisantes. Vérifiez que Firestore est créé et que les règles de sécurité sont publiées.';
    if (lang === 'en')
      return 'Insufficient permissions. Make sure Firestore is created and security rules are published.';
    return 'لا تملك الصلاحية الكافية لتنفيذ هذه العملية. تأكد من إنشاء قاعدة Firestore ونشر قواعد الأمان.';
  }
  if (raw.includes('Quota exceeded')) {
    if (lang === 'fr')
      return 'Quota quotidien dépassé pour la base de données. Réessayez plus tard.';
    if (lang === 'en')
      return 'Daily database quota exceeded. Please try again later.';
    return 'تم تجاوز الحد اليومي للاستخدام في قاعدة البيانات. يرجى المحاولة لاحقاً.';
  }
  if (lang === 'fr') return 'Une erreur est survenue lors de la connexion au serveur. Veuillez réessayer.';
  if (lang === 'en') return 'A connection error occurred. Please try again.';
  return 'حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.';
}

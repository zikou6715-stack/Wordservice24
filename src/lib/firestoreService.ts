import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
  writeBatch,
  getCountFromServer,
} from 'firebase/firestore';
import {
  db,
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  OperationType,
  handleFirestoreError,
} from './firebase';
import {
  Governorate,
  ProviderPrivateInfo,
  ProviderProfile,
  ServiceCategory,
  ServiceListing,
  VerificationStatus,
} from '../types';
import {
  sanitizeKeywords,
  sanitizeText,
  ProviderFormValues,
  ServiceFormValues,
} from './validation';
import { VALIDATION_LIMITS } from '../types';

function requireDb() {
  if (!db) {
    throw new Error('FIREBASE_NOT_CONFIGURED');
  }
  return db;
}

export async function deleteProviderDocuments(
  uid: string,
  includePrivate = true,
  throwOnError = false
): Promise<void> {
  if (!db) {
    if (throwOnError) {
      throw new Error('FIREBASE_NOT_CONFIGURED');
    }
    return;
  }

  // 1. Delete any service listings owned by this provider so none stay in search
  try {
    const svcsSnap = await getDocs(
      query(collection(db, 'services'), where('ownerId', '==', uid), limit(100))
    );
    if (!svcsSnap.empty) {
      const svcBatch = writeBatch(db);
      svcsSnap.docs.forEach((d) => svcBatch.delete(d.ref));
      await svcBatch.commit();
    }
  } catch (error) {
    console.warn('Could not delete provider services:', error);
  }

  // 2. Explicitly delete public provider document (/providers/{uid})
  try {
    await deleteDoc(doc(db, 'providers', uid));
  } catch (error) {
    const raw = error instanceof Error ? error.message : String(error);
    if (!raw.includes('not-found') && throwOnError) {
      handleFirestoreError(error, OperationType.DELETE, `providers/${uid}`);
    }
  }

  // 3. Delete private PII document if this is a verified email/Google account
  if (includePrivate) {
    try {
      await deleteDoc(doc(db, 'providers_private', uid));
    } catch (error) {
      const raw = error instanceof Error ? error.message : String(error);
      if (!raw.includes('not-found')) {
        console.warn('Could not delete provider private record:', error);
      }
    }
  }
}

export async function checkIsAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email && email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  if (!db) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchCategories(): Promise<ServiceCategory[]> {
  if (!db) return [];
  const path = 'categories';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ServiceCategory, 'id'>),
    }));
    return items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    console.warn('تعذر قراءة الأقسام من Firestore، سيتم اعتماد الدليل الأساسي مؤقتاً:', error);
    return [];
  }
}

export async function fetchGovernorates(): Promise<Governorate[]> {
  if (!db) return [];
  const path = 'governorates';
  try {
    const q = query(collection(db, path), limit(40));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Governorate, 'id'>),
    }));
    return items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    console.warn('تعذر قراءة الولايات من Firestore، سيتم اعتماد الدليل الرسمي المدمج:', error);
    return [];
  }
}

export async function fetchApprovedProviders(maxItems = 60): Promise<ProviderProfile[]> {
  if (!db) return [];
  const path = 'providers';
  try {
    const q = query(
      collection(db, path),
      where('verificationStatus', '==', 'approved'),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ProviderProfile, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchRegisteredProviders(maxItems = 100): Promise<ProviderProfile[]> {
  if (!db) return [];
  const path = 'providers';
  try {
    const snap = await getDocs(
      query(
        collection(db, path),
        where('verificationStatus', 'in', ['approved', 'pending']),
        limit(maxItems)
      )
    );
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ProviderProfile, 'id'>),
    }));
  } catch {
    return fetchApprovedProviders(maxItems);
  }
}

export async function fetchPublicServices(maxItems = 80): Promise<ServiceListing[]> {
  if (!db) return [];
  const path = 'services';
  try {
    const q = query(
      collection(db, path),
      where('active', '==', true),
      where('providerVerified', '==', true),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ServiceListing, 'id'>),
    }));
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchProviderById(providerId: string): Promise<ProviderProfile | null> {
  if (!db) return null;
  const path = `providers/${providerId}`;
  try {
    const snap = await getDoc(doc(db, 'providers', providerId));
    if (!snap.exists()) return null;
    return {
      id: snap.id,
      ...(snap.data() as Omit<ProviderProfile, 'id'>),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchMyProviderPrivate(uid: string): Promise<ProviderPrivateInfo | null> {
  if (!db) return null;
  const path = `providers_private/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'providers_private', uid));
    if (!snap.exists()) return null;
    return snap.data() as ProviderPrivateInfo;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchProviderServices(providerId: string, onlyPublic: boolean): Promise<ServiceListing[]> {
  if (!db) return [];
  const path = 'services';
  try {
    const q = onlyPublic
      ? query(
          collection(db, path),
          where('providerId', '==', providerId),
          where('active', '==', true),
          where('providerVerified', '==', true),
          limit(50)
        )
      : query(
          collection(db, path),
          where('ownerId', '==', providerId),
          limit(50)
        );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ServiceListing, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function registerProviderProfile(params: {
  uid: string;
  email: string;
  googleName: string;
  values: ProviderFormValues;
  category: ServiceCategory;
  governorate: Governorate;
  skipPublicPhone?: boolean;
}): Promise<ProviderProfile> {
  const firestore = requireDb();
  const { uid, email, googleName, values, category, governorate, skipPublicPhone } = params;
  const batch = writeBatch(firestore);

  const publicRef = doc(firestore, 'providers', uid);
  const privateRef = doc(firestore, 'providers_private', uid);

  const displayName = sanitizeText(values.displayName, VALIDATION_LIMITS.MAX_NAME_LEN);
  const description = sanitizeText(values.description, VALIDATION_LIMITS.MAX_DESC_LEN);
  const phone = sanitizeText(values.phone, VALIDATION_LIMITS.MAX_PHONE_LEN);
  const address = sanitizeText(values.address, VALIDATION_LIMITS.MAX_ADDRESS_LEN);
  const workingHours = sanitizeText(values.workingHours, VALIDATION_LIMITS.MAX_HOURS_LEN);
  const logoUrl = sanitizeText(values.logoUrl, VALIDATION_LIMITS.MAX_URL_LEN);

  const publicPayload = {
    ownerId: uid,
    displayName,
    categoryId: category.id,
    categoryName: category.name,
    description,
    governorateId: governorate.id,
    governorateName: governorate.name,
    delegation: sanitizeText(values.delegation, VALIDATION_LIMITS.MAX_NAME_LEN),
    workingHours,
    logoUrl,
    phonePublic: skipPublicPhone ? '' : phone,
    addressPublic: address,
    verificationStatus: 'pending' as VerificationStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  batch.set(publicRef, publicPayload);

  if (email.trim().length >= 3) {
    const privatePayload = {
      ownerId: uid,
      email: sanitizeText(email, VALIDATION_LIMITS.MAX_EMAIL_LEN),
      googleName: sanitizeText(googleName || displayName, VALIDATION_LIMITS.MAX_NAME_LEN),
      phone,
      address,
      updatedAt: serverTimestamp(),
    };
    batch.set(privateRef, privatePayload);
  }

  try {
    await batch.commit();
    return {
      id: uid,
      ...publicPayload,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `providers/${uid}`);
  }
}

export async function updateProviderProfile(params: {
  uid: string;
  googleName: string;
  values: ProviderFormValues;
  category: ServiceCategory;
  governorate: Governorate;
  skipPublicPhone?: boolean;
  includePrivate?: boolean;
}): Promise<void> {
  const firestore = requireDb();
  const { uid, googleName, values, category, governorate, skipPublicPhone, includePrivate = true } = params;
  const batch = writeBatch(firestore);

  const publicRef = doc(firestore, 'providers', uid);
  const privateRef = doc(firestore, 'providers_private', uid);

  const displayName = sanitizeText(values.displayName, VALIDATION_LIMITS.MAX_NAME_LEN);
  const description = sanitizeText(values.description, VALIDATION_LIMITS.MAX_DESC_LEN);
  const phone = sanitizeText(values.phone, VALIDATION_LIMITS.MAX_PHONE_LEN);
  const address = sanitizeText(values.address, VALIDATION_LIMITS.MAX_ADDRESS_LEN);
  const workingHours = sanitizeText(values.workingHours, VALIDATION_LIMITS.MAX_HOURS_LEN);
  const logoUrl = sanitizeText(values.logoUrl, VALIDATION_LIMITS.MAX_URL_LEN);

  batch.update(publicRef, {
    displayName,
    categoryId: category.id,
    categoryName: category.name,
    description,
    governorateId: governorate.id,
    governorateName: governorate.name,
    delegation: sanitizeText(values.delegation, VALIDATION_LIMITS.MAX_NAME_LEN),
    workingHours,
    logoUrl,
    phonePublic: skipPublicPhone ? '' : phone,
    addressPublic: address,
    updatedAt: serverTimestamp(),
  });

  if (includePrivate) {
    batch.update(privateRef, {
      googleName: sanitizeText(googleName || displayName, VALIDATION_LIMITS.MAX_NAME_LEN),
      phone,
      address,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `providers/${uid}`);
  }
}

export async function createServiceListing(params: {
  provider: ProviderProfile;
  values: ServiceFormValues;
  category: ServiceCategory;
  governorate: Governorate;
}): Promise<ServiceListing> {
  const firestore = requireDb();
  const uid = auth?.currentUser?.uid;
  if (!uid) throw new Error('FIREBASE_NOT_CONFIGURED');

  const { provider, values, category, governorate } = params;
  const serviceRef = doc(collection(firestore, 'services'));
  const keywords = sanitizeKeywords(values.keywordsText);

  const payload = {
    providerId: provider.id,
    ownerId: uid,
    providerName: provider.displayName,
    providerVerified: provider.verificationStatus === 'approved',
    title: sanitizeText(values.title, VALIDATION_LIMITS.MAX_TITLE_LEN),
    description: sanitizeText(values.description, VALIDATION_LIMITS.MAX_DESC_LEN),
    keywords,
    categoryId: category.id,
    categoryName: category.name,
    governorateId: governorate.id,
    governorateName: governorate.name,
    delegation: sanitizeText(values.delegation, VALIDATION_LIMITS.MAX_NAME_LEN),
    workingHours: sanitizeText(values.workingHours || provider.workingHours || '', VALIDATION_LIMITS.MAX_HOURS_LEN),
    contactPhone: sanitizeText(provider.phonePublic || '', VALIDATION_LIMITS.MAX_PHONE_LEN),
    address: sanitizeText(provider.addressPublic || '', VALIDATION_LIMITS.MAX_ADDRESS_LEN),
    priceHint: sanitizeText(values.priceHint, VALIDATION_LIMITS.MAX_PRICE_LEN),
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(serviceRef, payload);
    return {
      id: serviceRef.id,
      ...payload,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `services/${serviceRef.id}`);
  }
}

export async function updateServiceListing(params: {
  serviceId: string;
  providerName: string;
  values: ServiceFormValues;
  category: ServiceCategory;
  governorate: Governorate;
  active: boolean;
  contactPhone?: string;
  address?: string;
}): Promise<void> {
  const firestore = requireDb();
  const { serviceId, providerName, values, category, governorate, active, contactPhone, address } = params;
  const path = `services/${serviceId}`;
  try {
    await updateDoc(doc(firestore, 'services', serviceId), {
      providerName: sanitizeText(providerName, VALIDATION_LIMITS.MAX_NAME_LEN),
      title: sanitizeText(values.title, VALIDATION_LIMITS.MAX_TITLE_LEN),
      description: sanitizeText(values.description, VALIDATION_LIMITS.MAX_DESC_LEN),
      keywords: sanitizeKeywords(values.keywordsText),
      categoryId: category.id,
      categoryName: category.name,
      governorateId: governorate.id,
      governorateName: governorate.name,
      delegation: sanitizeText(values.delegation, VALIDATION_LIMITS.MAX_NAME_LEN),
      workingHours: sanitizeText(values.workingHours, VALIDATION_LIMITS.MAX_HOURS_LEN),
      contactPhone: sanitizeText(contactPhone || '', VALIDATION_LIMITS.MAX_PHONE_LEN),
      address: sanitizeText(address || '', VALIDATION_LIMITS.MAX_ADDRESS_LEN),
      priceHint: sanitizeText(values.priceHint, VALIDATION_LIMITS.MAX_PRICE_LEN),
      active,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteServiceListing(serviceId: string): Promise<void> {
  const firestore = requireDb();
  const path = `services/${serviceId}`;
  try {
    await deleteDoc(doc(firestore, 'services', serviceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ==========================================
// Administration Functions (Admin Only)
// ==========================================

export async function adminFetchAllProviders(): Promise<ProviderProfile[]> {
  const firestore = requireDb();
  const path = 'providers';
  try {
    const q = query(collection(firestore, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ProviderProfile, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchAllServices(): Promise<ServiceListing[]> {
  const firestore = requireDb();
  const path = 'services';
  try {
    const q = query(collection(firestore, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ServiceListing, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminSetProviderStatus(
  providerId: string,
  status: VerificationStatus,
  reviewNote: string
): Promise<void> {
  const firestore = requireDb();
  const path = `providers/${providerId}`;
  try {
    const batch = writeBatch(firestore);
    batch.update(doc(firestore, 'providers', providerId), {
      verificationStatus: status,
      reviewNote: sanitizeText(reviewNote, VALIDATION_LIMITS.MAX_NOTE_LEN),
      updatedAt: serverTimestamp(),
    });

    // Propagate verification flag to provider's services
    const q = query(collection(firestore, 'services'), where('ownerId', '==', providerId), limit(50));
    const svcSnap = await getDocs(q);
    svcSnap.docs.forEach((svcDoc) => {
      batch.update(svcDoc.ref, {
        providerVerified: status === 'approved',
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminSaveCategory(category: ServiceCategory): Promise<void> {
  const firestore = requireDb();
  const path = `categories/${category.id}`;
  try {
    await setDoc(doc(firestore, 'categories', category.id), {
      name: sanitizeText(category.name, VALIDATION_LIMITS.MAX_NAME_LEN),
      description: sanitizeText(category.description, VALIDATION_LIMITS.MAX_NOTE_LEN),
      iconKey: sanitizeText(category.iconKey || 'wrench', 40),
      order: category.order,
      popular: Boolean(category.popular),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteCategory(categoryId: string): Promise<void> {
  const firestore = requireDb();
  const path = `categories/${categoryId}`;
  try {
    await deleteDoc(doc(firestore, 'categories', categoryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveGovernorate(gov: Governorate): Promise<void> {
  const firestore = requireDb();
  const path = `governorates/${gov.id}`;
  try {
    await setDoc(doc(firestore, 'governorates', gov.id), {
      name: sanitizeText(gov.name, VALIDATION_LIMITS.MAX_NAME_LEN),
      code: sanitizeText(gov.code, 10),
      region: sanitizeText(gov.region, 80),
      order: gov.order,
      delegations: gov.delegations.slice(0, VALIDATION_LIMITS.MAX_DELEGATIONS),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPlatformCounts(): Promise<{
  approvedProviders: number;
  publishedServices: number;
}> {
  if (!db) return { approvedProviders: 0, publishedServices: 0 };
  try {
    const [provCount, svcCount] = await Promise.all([
      getCountFromServer(query(collection(db, 'providers'), where('verificationStatus', '==', 'approved'))),
      getCountFromServer(query(collection(db, 'services'), where('active', '==', true), where('providerVerified', '==', true))),
    ]);
    return {
      approvedProviders: provCount.data().count,
      publishedServices: svcCount.data().count,
    };
  } catch {
    return { approvedProviders: 0, publishedServices: 0 };
  }
}

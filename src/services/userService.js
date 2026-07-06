import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../app/firebase';
import { ROLES, DASHBOARD_BY_ROLE } from '../constants/roles';

const USERS = 'users';

export function cleanObject(data) {
  return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined));
}

export async function createUserProfile(uid, data) {
  const payload = cleanObject({
    uid,
    name: data.name || '',
    email: data.email || '',
    phone: data.phone || '',
    role: data.role || ROLES.CUSTOMER,
    status: 'active',
    photoURL: data.photoURL || '',
    businessName: data.businessName || '',
    businessDescription: data.businessDescription || '',
    businessCategory: data.businessCategory || '',
    businessPhone: data.businessPhone || data.phone || '',
    businessWhatsapp: data.businessWhatsapp || data.businessPhone || data.phone || '',
    businessLocationId: data.businessLocationId || '',
    businessLocationName: data.businessLocationName || '',
    providerStatus: data.role === ROLES.PROVIDER ? 'pending' : 'not_applicable',
    verificationStatus: data.role === ROLES.PROVIDER ? 'unverified' : 'not_applicable',
    kycStatus: data.role === ROLES.PROVIDER ? 'not_submitted' : 'not_applicable',
    isVerifiedProvider: false,
    profileCompleted: Boolean(data.profileCompleted),
    onboardingCompleted: Boolean(data.onboardingCompleted),
    providerRejectionReason: '',
    kycRejectionReason: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  });
  await setDoc(doc(db, USERS, uid), payload);
  return { id: uid, ...payload };
}

export async function getUserProfile(uid) {
  if (!uid) return null;
  const snap = await getDoc(doc(db, USERS, uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUserProfile(uid, data) {
  const safe = cleanObject({
    name: data.name,
    phone: data.phone,
    photoURL: data.photoURL,
    businessName: data.businessName,
    businessDescription: data.businessDescription,
    businessPhone: data.businessPhone,
    businessWhatsapp: data.businessWhatsapp,
    businessCategory: data.businessCategory,
    businessLocationId: data.businessLocationId,
    businessLocationName: data.businessLocationName,
    profileCompleted: data.profileCompleted,
    onboardingCompleted: data.onboardingCompleted,
    updatedAt: serverTimestamp(),
  });
  await updateDoc(doc(db, USERS, uid), safe);
  return getUserProfile(uid);
}

export async function updateLastLogin(uid) {
  if (!uid) return;
  await updateDoc(doc(db, USERS, uid), { lastLoginAt: serverTimestamp() });
}

export async function checkUserStatus(uid) {
  const profile = await getUserProfile(uid);
  return profile?.status || null;
}

export function getRoleRedirectPath(profile) {
  if (!profile) return '/login';
  if (profile.status === 'blocked') return '/account/blocked';
  if (profile.role === ROLES.PROVIDER && !profile.onboardingCompleted) return '/provider/onboarding';
  return DASHBOARD_BY_ROLE[profile.role] || '/customer/dashboard';
}

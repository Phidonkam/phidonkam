import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../app/firebase';
import { ROLES } from '../constants/roles';
import { createUserProfile, getUserProfile, updateLastLogin } from './userService';

export async function registerCustomer(data) {
  const credential = await createUserWithEmailAndPassword(auth, data.email, data.password);
  await updateProfile(credential.user, { displayName: data.name });
  await createUserProfile(credential.user.uid, {
    ...data,
    role: ROLES.CUSTOMER,
    profileCompleted: true,
    onboardingCompleted: true,
  });
  return credential.user;
}

export async function registerProvider(data) {
  const credential = await createUserWithEmailAndPassword(auth, data.email, data.password);
  await updateProfile(credential.user, { displayName: data.name });
  await createUserProfile(credential.user.uid, {
    ...data,
    role: ROLES.PROVIDER,
    profileCompleted: true,
    onboardingCompleted: false,
  });
  return credential.user;
}

export async function loginUser({ email, password }) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  await updateLastLogin(credential.user.uid);
  return credential;
}

export function logoutUser() { return signOut(auth); }
export function resetPassword(email) { return sendPasswordResetEmail(auth, email); }
export { getUserProfile };

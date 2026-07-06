import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../app/firebase';
import { ROLES } from '../constants/roles';
import { loginUser, logoutUser, registerCustomer as registerCustomerAccount, registerProvider as registerProviderAccount, resetPassword as resetPasswordEmail } from '../services/authService';
import { createUserProfile, getUserProfile, updateUserProfile as updateProfileDocument } from '../services/userService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);

  async function refreshUserProfile(uid = currentUser?.uid) {
    if (!uid) return null;
    setProfileLoading(true);
    try {
      const profile = await getUserProfile(uid);
      setUserProfile(profile);
      return profile;
    } finally {
      setProfileLoading(false);
    }
  }

  useEffect(() => onAuthStateChanged(auth, async (user) => {
    setAuthLoading(true);
    setCurrentUser(user);
    if (!user) {
      setUserProfile(null);
      setAuthLoading(false);
      return;
    }
    setProfileLoading(true);
    try {
      let profile = await getUserProfile(user.uid);
      if (!profile) {
        profile = await createUserProfile(user.uid, {
          name: user.displayName || '',
          email: user.email || '',
          role: ROLES.CUSTOMER,
          profileCompleted: false,
          onboardingCompleted: false,
        });
      }
      setUserProfile(profile);
    } finally {
      setProfileLoading(false);
      setAuthLoading(false);
    }
  }), []);

  async function login(email, password) { return loginUser({ email, password }); }
  async function registerCustomer(data) { return registerCustomerAccount(data); }
  async function registerProvider(data) { return registerProviderAccount(data); }
  async function logout() { return logoutUser(); }
  async function resetPassword(email) { return resetPasswordEmail(email); }
  async function updateUserProfile(data) {
    if (!currentUser?.uid) throw new Error('You must be logged in.');
    const next = await updateProfileDocument(currentUser.uid, data);
    setUserProfile(next);
    return next;
  }

  const value = useMemo(() => ({
    currentUser,
    user: currentUser,
    userProfile,
    profile: userProfile,
    role: userProfile?.role,
    isAdmin: userProfile?.role === ROLES.ADMIN,
    isProvider: userProfile?.role === ROLES.PROVIDER,
    isCustomer: userProfile?.role === ROLES.CUSTOMER,
    loading: authLoading || profileLoading,
    authLoading,
    profileLoading,
    isAuthenticated: Boolean(currentUser),
    login,
    registerCustomer,
    registerProvider,
    logout,
    resetPassword,
    updateUserProfile,
    refreshUserProfile,
  }), [currentUser, userProfile, authLoading, profileLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);

export function friendlyFirebaseError(error) {
  const code = error?.code || '';
  const messages = {
    'auth/invalid-email': 'Invalid email address',
    'auth/user-not-found': 'Account not found',
    'auth/wrong-password': 'Incorrect password',
    'auth/invalid-credential': 'Invalid email or password',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/requires-recent-login': 'Please log in again to continue.',
  };
  return messages[code] || error?.message || 'Something went wrong. Please try again.';
}

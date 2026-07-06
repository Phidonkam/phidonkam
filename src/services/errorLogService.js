import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../app/firebase';

export function logClientError(error, context = {}) {
  const payload = {
    message: error?.message || String(error || 'Unknown error'),
    stack: import.meta.env.DEV ? error?.stack || '' : '',
    context,
    userAgent: navigator.userAgent,
    path: window.location.pathname,
    createdAt: serverTimestamp(),
  };
  if (import.meta.env.DEV) console.error('Client error:', payload);
  return addDoc(collection(db, 'clientErrorLogs'), payload).catch((err) => {
    if (import.meta.env.DEV) console.warn('Failed to write client error log:', err.message);
  });
}

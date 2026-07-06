import { collection, deleteDoc, doc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import { db } from '../app/firebase';
import { COLLECTIONS } from '../constants/appConstants';
const idFor = (userId, providerId) => `${userId}_${providerId}`;
export async function addFavoriteProvider(userId, service) { await setDoc(doc(db, COLLECTIONS.FAVORITE_PROVIDERS, idFor(userId, service.providerId)), { userId, providerId: service.providerId, providerName: service.providerName || '', providerBusinessName: service.providerBusinessName || '', providerPhone: service.contactPhone || '', providerWhatsapp: service.whatsappNumber || '', providerLocationName: service.locationName || '', createdAt: serverTimestamp() }, { merge: true }); }
export async function removeFavoriteProvider(userId, providerId) { await deleteDoc(doc(db, COLLECTIONS.FAVORITE_PROVIDERS, idFor(userId, providerId))); }
export async function isProviderFavorited(userId, providerId) { const snap = await getDocs(query(collection(db, COLLECTIONS.FAVORITE_PROVIDERS), where('userId','==',userId), where('providerId','==',providerId))); return !snap.empty; }
export async function getCustomerFavoriteProviders(userId) { const snap = await getDocs(query(collection(db, COLLECTIONS.FAVORITE_PROVIDERS), where('userId','==',userId))); return snap.docs.map((d) => ({ id: d.id, ...d.data() })); }

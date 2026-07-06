import { collection, deleteDoc, doc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import { db } from '../app/firebase';
import { COLLECTIONS } from '../constants/appConstants';
const idFor = (userId, serviceId) => `${userId}_${serviceId}`;
const imageOf = (service) => { const img = (service.images || []).find((x) => x?.isPrimary) || service.images?.[0]; return typeof img === 'string' ? img : img?.url || ''; };
export async function addFavoriteService(userId, service) { await setDoc(doc(db, COLLECTIONS.FAVORITES, idFor(userId, service.id)), { userId, serviceId: service.id, serviceTitle: service.title, serviceSlug: service.slug || service.id, serviceImage: imageOf(service), providerId: service.providerId, providerBusinessName: service.providerBusinessName || service.providerName || '', categoryName: service.categoryName || '', locationName: service.locationName || '', createdAt: serverTimestamp() }, { merge: true }); }
export async function removeFavoriteService(userId, serviceId) { await deleteDoc(doc(db, COLLECTIONS.FAVORITES, idFor(userId, serviceId))); }
export async function isServiceFavorited(userId, serviceId) { const snap = await getDocs(query(collection(db, COLLECTIONS.FAVORITES), where('userId','==',userId), where('serviceId','==',serviceId))); return !snap.empty; }
export async function getCustomerFavorites(userId) { const snap = await getDocs(query(collection(db, COLLECTIONS.FAVORITES), where('userId','==',userId))); return snap.docs.map((d) => ({ id: d.id, ...d.data() })); }

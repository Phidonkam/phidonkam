import { addDoc, collection, deleteDoc, doc, getDocs, query, where, orderBy, updateDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db } from '../app/firebase';

const mapDocs = (snap) => snap.docs.map(d => ({ id:d.id, ...d.data() }));
const safe = async (p, fallback=[]) => { try { return await p; } catch (e) { console.warn('Notification query failed:', e.message); return fallback; } };

export function createNotification(data) {
  return addDoc(collection(db, 'notifications'), { read:false, ...data, createdAt: serverTimestamp() });
}
export function createNotificationForUser(userId, data) { return createNotification({ userId, ...data }); }
export function getUserNotifications(userId) {
  if (!userId) return [];
  return safe(getDocs(query(collection(db, 'notifications'), where('userId','==',userId), orderBy('createdAt','desc'))).then(mapDocs));
}
export async function getUnreadNotificationCount(userId) {
  const items = await getUserNotifications(userId); return items.filter(n => !n.read).length;
}
export function markNotificationAsRead(notificationId, userId) { return updateDoc(doc(db, 'notifications', notificationId), { userId, read:true, readAt: serverTimestamp() }); }
export async function markAllNotificationsAsRead(userId) { const items = await getUserNotifications(userId); const batch = writeBatch(db); items.filter(n=>!n.read).forEach(n => batch.update(doc(db,'notifications',n.id), { read:true, readAt: serverTimestamp() })); return batch.commit(); }
export function deleteNotification(notificationId) { return deleteDoc(doc(db, 'notifications', notificationId)); }

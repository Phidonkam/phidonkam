import { addDoc, collection, getDocs, query, orderBy, where, serverTimestamp, limit } from 'firebase/firestore';
import { db } from '../app/firebase';

const list = async (q) => { try { const snap = await getDocs(q); return snap.docs.map(d => ({ id:d.id, ...d.data() })); } catch (e) { console.warn('Audit log query failed:', e.message); return []; } };

export async function createAuditLog(data) {
  return addDoc(collection(db, 'auditLogs'), { ...data, createdAt: serverTimestamp() });
}
export function getAuditLogs(filters = {}) {
  const constraints = [orderBy('createdAt','desc'), limit(100)];
  if (filters.entityType) constraints.unshift(where('entityType','==',filters.entityType));
  if (filters.actorId) constraints.unshift(where('actorId','==',filters.actorId));
  return list(query(collection(db, 'auditLogs'), ...constraints));
}
export function getEntityAuditLogs(entityType, entityId) {
  return list(query(collection(db, 'auditLogs'), where('entityType','==',entityType), where('entityId','==',entityId), orderBy('createdAt','desc')));
}

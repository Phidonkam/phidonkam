import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, where, orderBy, serverTimestamp, updateDoc } from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../app/firebase';
import { createAuditLog } from './auditLogService';

const docs = (snap) => snap.docs.map(d => ({ id:d.id, ...d.data() }));
const safe = async (p, fallback=[]) => { try { return await p; } catch (e) { console.warn('KYC query failed:', e.message); return fallback; } };

export function getProviderKycDocuments(providerId) {
  if (!providerId) return [];
  return safe(getDocs(query(collection(db,'providerKycDocuments'), where('providerId','==',providerId), orderBy('createdAt','desc'))).then(docs));
}
export async function getProviderKycDocumentById(documentId, providerId) {
  const snap = await getDoc(doc(db,'providerKycDocuments',documentId));
  if (!snap.exists()) return null; const data = { id:snap.id, ...snap.data() };
  return !providerId || data.providerId === providerId ? data : null;
}
export async function uploadKycDocument(providerId, data, file) {
  const created = await addDoc(collection(db,'providerKycDocuments'), { providerId, providerName:data.providerName || '', providerBusinessName:data.providerBusinessName || '', documentType:data.documentType, documentNumber:data.documentNumber || '', fileName:file?.name || '', filePath:'', fileUrl:'', fileType:file?.type || '', fileSize:file?.size || 0, status:'pending', remarks:'', createdAt:serverTimestamp(), updatedAt:serverTimestamp() });
  let filePath = '';
  if (file) { filePath = `kyc/${providerId}/${created.id}/${Date.now()}-${file.name}`; const fileRef = ref(storage, filePath); await uploadBytes(fileRef, file); const fileUrl = await getDownloadURL(fileRef); await updateDoc(doc(db,'providerKycDocuments',created.id), { filePath, fileUrl, updatedAt:serverTimestamp() }); }
  await updateProviderKycStatus(providerId);
  await createAuditLog({ actorId:providerId, actorRole:'provider', action:'kyc_uploaded', entityType:'kyc', entityId:created.id, entityTitle:data.documentType });
  return created.id;
}
export async function deleteKycDocument(documentId, providerId) { const item = await getProviderKycDocumentById(documentId, providerId); if (item?.filePath) { try { await deleteObject(ref(storage, item.filePath)); } catch {} } await deleteDoc(doc(db,'providerKycDocuments',documentId)); await updateProviderKycStatus(providerId); }
export async function resubmitKycDocument(documentId, providerId, data, file) { await deleteKycDocument(documentId, providerId); return uploadKycDocument(providerId, data, file); }
export async function getProviderKycStatus(providerId) { const items = await getProviderKycDocuments(providerId); if (!items.length) return 'not_submitted'; if (items.some(i => i.status === 'rejected')) return 'rejected'; if (items.some(i => i.status === 'pending')) return 'pending'; return 'approved'; }
export async function updateProviderKycStatus(providerId) { const kycStatus = await getProviderKycStatus(providerId); try { await updateDoc(doc(db,'users',providerId), { kycStatus, updatedAt:serverTimestamp() }); } catch {} return kycStatus; }

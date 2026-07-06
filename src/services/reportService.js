import { addDoc, collection, doc, getDoc, getDocs, query, where, orderBy, serverTimestamp } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../app/firebase';
import { createNotificationForUser } from './notificationService';
import { createAuditLog } from './auditLogService';

const priorityFor = (type) => ({ payment_issue:'high', unsafe_behavior:'high', abusive_content:'medium', fake_provider:'medium', fake_service:'medium', spam:'low', wrong_price:'low', other:'low' }[type] || 'low');
const docs = s => s.docs.map(d => ({ id:d.id, ...d.data() }));
async function createReport(base, data, file) {
  const report = await addDoc(collection(db,'fraudReports'), { ...base, ...data, priority: priorityFor(data.reportType), status:'open', evidenceFileName:file?.name || '', evidencePath:'', evidenceUrl:'', evidenceType:file?.type || '', evidenceSize:file?.size || 0, createdAt:serverTimestamp(), updatedAt:serverTimestamp() });
  if (file) { const path = `fraudReports/${base.reporterId || 'anonymous'}/${report.id}/${Date.now()}-${file.name}`; const r = ref(storage, path); await uploadBytes(r, file); await addDoc(collection(db,'fraudReportFiles'), { reportId:report.id, path, url:await getDownloadURL(r), createdAt:serverTimestamp() }).catch(()=>{}); }
  await createNotificationForUser('admin', { type:'fraud_report_created', title:'New fraud report', message:data.description || 'A new report was submitted.', link:'/admin/fraud-reports', entityType:'fraudReport', entityId:report.id });
  await createAuditLog({ actorId:base.reporterId, actorName:base.reporterName, actorRole:base.reporterRole, action:'report_created', entityType:'fraudReport', entityId:report.id, entityTitle:data.reportType });
  return report.id;
}
export async function createServiceReport(serviceId, data, file) { let service = {}; try { const s=await getDoc(doc(db,'services',serviceId)); service=s.exists()?s.data():{}; } catch {} return createReport({ serviceId, serviceTitle:service.title || '', providerId:service.providerId || '', providerName:service.providerName || '', reporterId:data.reporterId, reporterName:data.reporterName, reporterRole:data.reporterRole, reporterEmail:data.reporterEmail }, data, file); }
export async function createProviderReport(providerId, data, file) { let p={}; try { const s=await getDoc(doc(db,'users',providerId)); p=s.exists()?s.data():{}; } catch {} return createReport({ providerId, providerName:p.businessName || p.name || '', reporterId:data.reporterId, reporterName:data.reporterName, reporterRole:data.reporterRole, reporterEmail:data.reporterEmail }, data, file); }
export async function createReviewReport(reviewId, data, file) { let r={}; try { const s=await getDoc(doc(db,'reviews',reviewId)); r=s.exists()?s.data():{}; } catch {} return createReport({ reviewId, serviceId:r.serviceId || '', providerId:r.providerId || '', providerName:r.providerName || '', reporterId:data.reporterId, reporterName:data.reporterName, reporterRole:data.reporterRole, reporterEmail:data.reporterEmail }, data, file); }
export async function getMyReports(userId) { if (!userId) return []; try { return docs(await getDocs(query(collection(db,'fraudReports'), where('reporterId','==',userId), orderBy('createdAt','desc')))); } catch { return []; } }
export async function getReportById(reportId) { const s=await getDoc(doc(db,'fraudReports', reportId)); return s.exists()?{ id:s.id, ...s.data() }:null; }

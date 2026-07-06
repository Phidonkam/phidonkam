import { collection, doc, getDoc, getDocs, query, where, orderBy, updateDoc, serverTimestamp, limit } from 'firebase/firestore';
import { db } from '../app/firebase';

const safeGetDocs = async (q) => { try { const snap = await getDocs(q); return snap.docs.map(d => ({ id: d.id, ...d.data() })); } catch (e) { console.warn('Admin query failed:', e.message); return []; } };
const byCreated = (name) => query(collection(db, name), orderBy('createdAt', 'desc'));
const getAll = (name) => safeGetDocs(byCreated(name));
const getOne = async (name, id) => { const s = await getDoc(doc(db, name, id)); return s.exists() ? { id: s.id, ...s.data() } : null; };

export async function getAdminStats() {
  const [users, services, bookings, reviews, kyc, reports] = await Promise.all([
    getAll('users'), getAll('services'), getAll('bookings'), getAll('reviews'), getAll('providerKycDocuments'), getAll('fraudReports')
  ]);
  const providers = users.filter(u => u.role === 'provider');
  return {
    totalUsers: users.length, totalCustomers: users.filter(u => u.role === 'customer').length, totalProviders: providers.length,
    pendingProviders: providers.filter(u => u.providerStatus === 'pending').length, approvedProviders: providers.filter(u => u.providerStatus === 'approved').length,
    rejectedProviders: providers.filter(u => u.providerStatus === 'rejected').length, suspendedProviders: providers.filter(u => u.providerStatus === 'suspended').length,
    totalServices: services.length, pendingServices: services.filter(s => s.approvalStatus === 'pending').length, approvedServices: services.filter(s => s.approvalStatus === 'approved').length,
    rejectedServices: services.filter(s => s.approvalStatus === 'rejected').length, featuredServices: services.filter(s => s.isFeatured).length,
    pendingKycDocuments: kyc.filter(k => k.status === 'pending').length, pendingReviews: reviews.filter(r => r.status === 'pending').length,
    openFraudReports: reports.filter(r => r.status === 'open').length, criticalFraudReports: reports.filter(r => r.priority === 'critical').length,
    totalBookings: bookings.length, completedBookings: bookings.filter(b => b.status === 'completed').length,
  };
}
export const getAllProviders = () => safeGetDocs(query(collection(db, 'users'), where('role', '==', 'provider')));
export const getProviderById = (id) => getOne('users', id);
export const approveProvider = (id) => updateDoc(doc(db, 'users', id), { providerStatus:'approved', verificationStatus:'verified', isVerifiedProvider:true, providerRejectionReason:'', updatedAt:serverTimestamp() });
export const rejectProvider = (id, reason='Rejected by admin') => updateDoc(doc(db, 'users', id), { providerStatus:'rejected', verificationStatus:'rejected', isVerifiedProvider:false, providerRejectionReason:reason, updatedAt:serverTimestamp() });
export const suspendProvider = (id, reason='Suspended by admin') => updateDoc(doc(db, 'users', id), { providerStatus:'suspended', isVerifiedProvider:false, providerRejectionReason:reason, updatedAt:serverTimestamp() });
export const reactivateProvider = (id) => updateDoc(doc(db, 'users', id), { providerStatus:'pending', status:'active', providerRejectionReason:'', updatedAt:serverTimestamp() });

export const getAllServicesForAdmin = () => getAll('services');
export const getAdminServiceById = (id) => getOne('services', id);
export const approveService = (id, adminId) => updateDoc(doc(db, 'services', id), { approvalStatus:'approved', status:'published', approvedBy:adminId, approvedAt:serverTimestamp(), rejectionReason:'', updatedAt:serverTimestamp() });
export const rejectService = (id, adminId, reason='Rejected by admin') => updateDoc(doc(db, 'services', id), { approvalStatus:'rejected', status:'inactive', rejectedBy:adminId, rejectedAt:serverTimestamp(), rejectionReason:reason, updatedAt:serverTimestamp() });
export const suspendService = (id, adminId, reason='Suspended by admin') => updateDoc(doc(db, 'services', id), { approvalStatus:'suspended', status:'inactive', suspendedBy:adminId, suspensionReason:reason, updatedAt:serverTimestamp() });
export const featureService = (id, featuredUntil=null) => updateDoc(doc(db, 'services', id), { isFeatured:true, featuredUntil:featuredUntil || null, updatedAt:serverTimestamp() });
export const removeFeaturedService = (id) => updateDoc(doc(db, 'services', id), { isFeatured:false, featuredUntil:null, updatedAt:serverTimestamp() });

export const getKycDocuments = () => getAll('providerKycDocuments');
export const getKycDocumentById = (id) => getOne('providerKycDocuments', id);
export const approveKycDocument = (id, adminId) => updateDoc(doc(db, 'providerKycDocuments', id), { status:'approved', reviewedBy:adminId, reviewedAt:serverTimestamp(), remarks:'', updatedAt:serverTimestamp() });
export const rejectKycDocument = (id, adminId, remarks='Rejected by admin') => updateDoc(doc(db, 'providerKycDocuments', id), { status:'rejected', reviewedBy:adminId, reviewedAt:serverTimestamp(), remarks, updatedAt:serverTimestamp() });

export const getPendingReviews = () => safeGetDocs(query(collection(db, 'reviews'), where('status', '==', 'pending')));
export const getAllReviewsForAdmin = () => getAll('reviews');
export const approveReview = (id, adminId) => updateDoc(doc(db, 'reviews', id), { status:'approved', moderatedBy:adminId, moderatedAt:serverTimestamp(), updatedAt:serverTimestamp() });
export const rejectReview = (id, adminId, reason='Rejected by admin') => updateDoc(doc(db, 'reviews', id), { status:'rejected', moderationNote:reason, moderatedBy:adminId, moderatedAt:serverTimestamp(), updatedAt:serverTimestamp() });
export async function recalculateServiceRating(serviceId) { const approved = await safeGetDocs(query(collection(db, 'reviews'), where('serviceId','==',serviceId), where('status','==','approved'))); const total = approved.length; const avg = total ? approved.reduce((s,r)=>s + Number(r.rating || 0),0) / total : 0; await updateDoc(doc(db, 'services', serviceId), { totalReviews: total, averageRating: Number(avg.toFixed(1)), updatedAt: serverTimestamp() }); }

export const getFraudReports = () => getAll('fraudReports');
export const getFraudReportById = (id) => getOne('fraudReports', id);
export const updateFraudReportStatus = (id, status, data={}) => updateDoc(doc(db, 'fraudReports', id), { status, ...data, updatedAt:serverTimestamp() });
export const resolveFraudReport = (id, adminId, note='Resolved') => updateDoc(doc(db, 'fraudReports', id), { status:'resolved', assignedTo:adminId, resolvedAt:serverTimestamp(), resolutionNote:note, updatedAt:serverTimestamp() });
export const rejectFraudReport = (id, adminId, note='Rejected') => updateDoc(doc(db, 'fraudReports', id), { status:'rejected', assignedTo:adminId, resolutionNote:note, updatedAt:serverTimestamp() });

export const getAllUsers = () => getAll('users');
export const blockUser = (id, reason='Blocked by admin') => updateDoc(doc(db, 'users', id), { status:'blocked', blockedReason:reason, updatedAt:serverTimestamp() });
export const unblockUser = (id) => updateDoc(doc(db, 'users', id), { status:'active', blockedReason:'', updatedAt:serverTimestamp() });
export const getTrustSafetySignals = async () => {
  const [reports, services, providers] = await Promise.all([getFraudReports(), getAllServicesForAdmin(), getAllProviders()]);
  return { highPriorityReports: reports.filter(r => ['high','critical'].includes(r.priority)), openReports: reports.filter(r => r.status === 'open'), suspendedServices: services.filter(s => s.approvalStatus === 'suspended'), suspendedProviders: providers.filter(p => p.providerStatus === 'suspended') };
};

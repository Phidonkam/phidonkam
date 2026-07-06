import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { db, storage } from '../app/firebase';
import { COLLECTIONS } from '../constants/appConstants';
import { makeSlug } from '../utils/slugify';

const servicesRef = () => collection(db, COLLECTIONS.SERVICES || 'services');
const serviceDoc = (id) => doc(db, COLLECTIONS.SERVICES || 'services', id);
const clean = (value) => String(value || '').toLowerCase().trim();

export function buildSearchKeywords(data) {
  return Array.from(new Set([data.title, data.khasiTitle, data.categoryName, data.locationName, data.providerBusinessName, ...(data.description || '').split(/\s+/)]
    .map(clean).filter(Boolean).slice(0, 40)));
}

function normalizeImageList(images = []) {
  if (!images.length) return [];
  const hasPrimary = images.some((image) => image.isPrimary);
  return images.slice(0, 5).map((image, index) => ({ ...image, isPrimary: hasPrimary ? Boolean(image.isPrimary) : index === 0 }));
}

function toTime(value) {
  if (!value) return 0;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.seconds === 'number') return value.seconds * 1000;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function normalizeServiceDoc(item) {
  const data = item.data();
  return { id: item.id, ...data, images: normalizeImageList(data.images || []) };
}

function sortNewestFirst(rows) {
  return rows.sort((a, b) => toTime(b.createdAt) - toTime(a.createdAt));
}

export async function getProviderServices(providerId) {
  if (!providerId) return [];

  // Keep this query simple: providerId equality only.
  // Adding orderBy('createdAt') requires a composite Firestore index and can make
  // providers see an empty/error state before indexes are created. We sort in the UI/service layer instead.
  const snap = await getDocs(query(servicesRef(), where('providerId', '==', providerId)));
  return sortNewestFirst(snap.docs.map(normalizeServiceDoc));
}

export async function getProviderServiceById(serviceId, providerId) {
  const snap = await getDoc(serviceDoc(serviceId));
  if (!snap.exists()) return null;
  const data = { id: snap.id, ...snap.data(), images: normalizeImageList(snap.data().images || []) };
  if (data.providerId !== providerId) return null;
  return data;
}

export async function createProviderService(providerId, data) {
  const payload = {
    ...data,
    providerId,
    slug: data.slug || makeSlug(data.title),
    searchKeywords: buildSearchKeywords(data),
    images: normalizeImageList(data.images || []),
    isFeatured: false,
    viewsCount: 0,
    averageRating: 0,
    totalReviews: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const created = await addDoc(servicesRef(), payload);
  return { id: created.id, ...payload };
}

export async function updateProviderService(serviceId, providerId, data) {
  const existing = await getProviderServiceById(serviceId, providerId);
  if (!existing) throw new Error('Service not found or access denied.');
  const payload = {
    ...data,
    providerId,
    slug: data.slug || existing.slug || makeSlug(data.title),
    searchKeywords: buildSearchKeywords({ ...existing, ...data }),
    images: normalizeImageList(data.images || existing.images || []),
    updatedAt: serverTimestamp(),
  };
  await updateDoc(serviceDoc(serviceId), payload);
  return { ...existing, ...payload };
}

export async function deleteProviderService(serviceId, providerId) {
  const existing = await getProviderServiceById(serviceId, providerId);
  if (!existing) throw new Error('Service not found or access denied.');
  await deleteDoc(serviceDoc(serviceId));
  await Promise.allSettled((existing.images || []).map((image) => image.path ? deleteServiceImage(image.path) : Promise.resolve()));
  return true;
}

export async function submitServiceForApproval(serviceId, providerId) {
  return updateProviderService(serviceId, providerId, { status: 'published', approvalStatus: 'pending' });
}

export async function markServiceInactive(serviceId, providerId) {
  return updateProviderService(serviceId, providerId, { status: 'inactive' });
}

export async function uploadServiceImage(providerId, serviceId, file, onProgress) {
  if (!file.type?.startsWith('image/')) throw new Error('Only image files are allowed.');
  if (file.size > 5 * 1024 * 1024) throw new Error('Image must be 5MB or smaller.');
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9_.-]/g, '-')}`;
  const path = `services/${providerId}/${serviceId}/${safeName}`;
  const imageRef = ref(storage, path);
  const task = uploadBytesResumable(imageRef, file, { contentType: file.type });
  await new Promise((resolve, reject) => {
    task.on('state_changed', (snap) => onProgress?.(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)), reject, resolve);
  });
  const url = await getDownloadURL(task.snapshot.ref);
  return { url, path, name: file.name, isPrimary: false, uploadedAt: new Date().toISOString() };
}

export async function deleteServiceImage(imagePath) {
  if (!imagePath) return false;
  await deleteObject(ref(storage, imagePath));
  return true;
}

export async function setPrimaryServiceImage(serviceId, providerId, imagePath) {
  const existing = await getProviderServiceById(serviceId, providerId);
  const images = (existing.images || []).map((image) => ({ ...image, isPrimary: image.path === imagePath || image.url === imagePath }));
  await updateDoc(serviceDoc(serviceId), { images: normalizeImageList(images), updatedAt: serverTimestamp() });
  return images;
}

export async function getProviderServiceStats(providerId) {
  if (!providerId) {
    return { total: 0, draft: 0, pending: 0, approved: 0, rejected: 0, featured: 0, views: 0, reviews: 0, averageRating: 0, services: [] };
  }
  const services = await getProviderServices(providerId).catch((error) => {
    console.error('Failed to load provider services:', error);
    return [];
  });
  const total = services.length;
  const counts = services.reduce((acc, item) => {
    acc.draft += item.status === 'draft' || item.approvalStatus === 'draft' ? 1 : 0;
    acc.pending += item.approvalStatus === 'pending' ? 1 : 0;
    acc.approved += item.approvalStatus === 'approved' ? 1 : 0;
    acc.rejected += item.approvalStatus === 'rejected' ? 1 : 0;
    acc.featured += item.isFeatured ? 1 : 0;
    acc.views += Number(item.viewsCount || 0);
    acc.reviews += Number(item.totalReviews || 0);
    acc.ratingSum += Number(item.averageRating || 0);
    return acc;
  }, { draft: 0, pending: 0, approved: 0, rejected: 0, featured: 0, views: 0, reviews: 0, ratingSum: 0 });
  return { total, ...counts, averageRating: total ? Number((counts.ratingSum / total).toFixed(1)) : 0, services };
}

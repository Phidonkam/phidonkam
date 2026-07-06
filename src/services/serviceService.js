import { collection, doc, getDoc, getDocs, increment, limit, orderBy, query, updateDoc, where } from 'firebase/firestore';
import { db } from '../app/firebase';
import { COLLECTIONS } from '../constants/appConstants';

const normalizeImages = (images = []) => images.map((image) => typeof image === 'string' ? image : image?.url).filter(Boolean);
const toService = (snap) => { const data = snap.data(); return { id: snap.id, ...data, images: normalizeImages(data.images || []) }; };
const safeText = (value) => String(value || '').toLowerCase();

export async function getApprovedServices(maxItems = 80) {
  const snap = await getDocs(query(collection(db, COLLECTIONS.SERVICES), where('approvalStatus', '==', 'approved'), where('status', '==', 'published'), limit(maxItems)));
  return snap.docs.map(toService);
}

export async function getFeaturedServices() {
  const services = await getApprovedServices();
  return services.filter((item) => item.isFeatured).slice(0, 8);
}

export async function getRecentlyAddedServices() {
  const snap = await getDocs(query(collection(db, COLLECTIONS.SERVICES), where('approvalStatus', '==', 'approved'), where('status', '==', 'published'), orderBy('createdAt', 'desc'), limit(8)));
  return snap.docs.map(toService);
}

export async function getPopularServices() {
  const services = await getApprovedServices();
  return services.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0)).slice(0, 8);
}

export async function getAvailableNowServices() {
  const services = await getApprovedServices();
  return services.filter((item) => item.availableNow).slice(0, 8);
}

export async function getServiceById(id) {
  const snap = await getDoc(doc(db, COLLECTIONS.SERVICES, id));
  if (!snap.exists()) return null;
  const service = toService(snap);
  return service.status === 'published' && service.approvalStatus === 'approved' ? service : null;
}

export async function getServiceBySlug(slug) {
  const services = await getApprovedServices();
  return services.find((item) => item.slug === slug || item.id === slug) || null;
}

export async function incrementServiceView(serviceId) {
  try {
    await updateDoc(doc(db, COLLECTIONS.SERVICES, serviceId), { viewsCount: increment(1) });
  } catch {
    // Non-blocking for public pages.
  }
}

export function filterServices(services, filters = {}) {
  let result = [...services];
  const keyword = safeText(filters.search).trim();
  if (keyword) {
    result = result.filter((service) => [service.title, service.khasiTitle, service.description, service.categoryName, service.locationName, service.searchKeywords]
      .map(safeText).join(' ').includes(keyword));
  }
  if (filters.category) result = result.filter((service) => [service.categorySlug, service.categoryId].includes(filters.category));
  if (filters.location) result = result.filter((service) => [service.locationSlug, service.locationId].includes(filters.location));
  if (filters.availableNow === 'true' || filters.availableNow === true) result = result.filter((service) => service.availableNow);
  switch (filters.sort) {
    case 'popular': result.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0)); break;
    case 'rating': result.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0)); break;
    case 'price_low': result.sort((a, b) => (a.price || 0) - (b.price || 0)); break;
    case 'price_high': result.sort((a, b) => (b.price || 0) - (a.price || 0)); break;
    default: result.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }
  return result;
}

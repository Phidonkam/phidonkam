import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { db } from '../app/firebase';

const safeDocs = async (collectionName, q = null) => {
  try {
    const snap = await getDocs(q || collection(db, collectionName));
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.warn(`Analytics read failed for ${collectionName}:`, error.message);
    return [];
  }
};

const dateValue = (value) => value?.toDate?.() || (value ? new Date(value) : null);
const isAfter = (value, days) => {
  const date = dateValue(value);
  if (!date || Number.isNaN(date.getTime())) return false;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return date >= cutoff;
};
const countBy = (items, key) => items.reduce((acc, item) => {
  const label = item[key] || 'Unknown';
  acc[label] = (acc[label] || 0) + 1;
  return acc;
}, {});
const topEntries = (obj, max = 5) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, max).map(([label, value]) => ({ label, value }));

export async function getAdminAnalytics() {
  const [users, services, bookings, reviews, reports, kyc] = await Promise.all([
    safeDocs('users'), safeDocs('services'), safeDocs('bookings'), safeDocs('reviews'), safeDocs('fraudReports'), safeDocs('providerKycDocuments'),
  ]);
  const providers = users.filter((u) => u.role === 'provider');
  const customers = users.filter((u) => u.role === 'customer');
  return {
    dailyUsers: users.filter((u) => isAfter(u.createdAt, 1)).length,
    weeklyUsers: users.filter((u) => isAfter(u.createdAt, 7)).length,
    monthlyUsers: users.filter((u) => isAfter(u.createdAt, 30)).length,
    providerGrowth: providers.length,
    customerGrowth: customers.length,
    bookingsToday: bookings.filter((b) => isAfter(b.createdAt, 1)).length,
    bookingsThisMonth: bookings.filter((b) => isAfter(b.createdAt, 30)).length,
    completedBookings: bookings.filter((b) => b.status === 'completed').length,
    pendingBookings: bookings.filter((b) => b.status === 'pending').length,
    popularCategories: topEntries(countBy(services, 'categoryName')),
    popularLocations: topEntries(countBy(services, 'locationName')),
    topProviders: topEntries(countBy(bookings, 'providerBusinessName')),
    mostViewedServices: [...services].sort((a, b) => Number(b.viewsCount || 0) - Number(a.viewsCount || 0)).slice(0, 5),
    averageRating: reviews.length ? Number((reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length).toFixed(1)) : 0,
    reportsSubmitted: reports.length,
    kycApprovals: kyc.filter((x) => x.status === 'approved').length,
    reviewApprovals: reviews.filter((x) => x.status === 'approved').length,
    fraudTrends: topEntries(countBy(reports, 'reportType')),
  };
}

export async function getProviderInsights(providerId) {
  const [services, bookings, favorites, reviews] = await Promise.all([
    safeDocs('services', query(collection(db, 'services'), where('providerId', '==', providerId), limit(50))),
    safeDocs('bookings', query(collection(db, 'bookings'), where('providerId', '==', providerId), limit(50))),
    safeDocs('favorites'),
    safeDocs('reviews', query(collection(db, 'reviews'), where('providerId', '==', providerId), limit(50))),
  ]);
  const providerFavoriteCount = favorites.filter((f) => services.some((s) => s.id === f.serviceId)).length;
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const views = services.reduce((sum, s) => sum + Number(s.viewsCount || 0), 0);
  return {
    views,
    favorites: providerFavoriteCount,
    bookings: bookings.length,
    completedJobs: completed,
    ratings: reviews.length ? Number((reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length).toFixed(1)) : 0,
    reviewCount: reviews.length,
    conversionRate: views ? Number(((bookings.length / views) * 100).toFixed(1)) : 0,
    monthlyActivity: bookings.filter((b) => isAfter(b.createdAt, 30)).length,
    mostViewedService: [...services].sort((a, b) => Number(b.viewsCount || 0) - Number(a.viewsCount || 0))[0] || null,
    recentActivity: [...bookings].sort((a, b) => (dateValue(b.createdAt)?.getTime() || 0) - (dateValue(a.createdAt)?.getTime() || 0)).slice(0, 5),
  };
}

export async function getCustomerInsights(customerId) {
  const [bookings, favorites, savedSearches, reviews] = await Promise.all([
    safeDocs('bookings', query(collection(db, 'bookings'), where('customerId', '==', customerId), limit(50))),
    safeDocs('favorites', query(collection(db, 'favorites'), where('userId', '==', customerId), limit(50))),
    safeDocs('savedSearches', query(collection(db, 'savedSearches'), where('userId', '==', customerId), limit(50))),
    safeDocs('reviews', query(collection(db, 'reviews'), where('customerId', '==', customerId), limit(50))),
  ]);
  return {
    bookingHistoryCount: bookings.length,
    completedServices: bookings.filter((b) => b.status === 'completed').length,
    favoriteCategories: topEntries(countBy(favorites, 'categoryName')),
    recentSearches: savedSearches.slice(0, 5),
    reviewsSubmitted: reviews.length,
  };
}

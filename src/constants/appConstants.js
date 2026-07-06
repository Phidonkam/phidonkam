export const ROLES = Object.freeze({
  ADMIN: 'admin',
  PROVIDER: 'provider',
  CUSTOMER: 'customer',
});

export const USER_STATUS = Object.freeze({
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BLOCKED: 'blocked',
});

export const PROVIDER_STATUS = Object.freeze({
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  SUSPENDED: 'suspended',
});

export const KYC_STATUS = Object.freeze({
  NOT_SUBMITTED: 'not_submitted',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
});

export const SERVICE_STATUS = Object.freeze({
  DRAFT: 'draft',
  PUBLISHED: 'published',
  INACTIVE: 'inactive',
  REJECTED: 'rejected',
});

export const APPROVAL_STATUS = Object.freeze({
  DRAFT: 'draft',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  SUSPENDED: 'suspended',
});

export const BOOKING_STATUS = Object.freeze({
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
});

export const REVIEW_STATUS = Object.freeze({
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
});

export const COLLECTIONS = Object.freeze({
  USERS: 'users',
  CATEGORIES: 'categories',
  LOCATIONS: 'locations',
  SERVICES: 'services',
  SERVICE_IMAGES: 'serviceImages',
  SERVICE_BUSINESS_HOURS: 'serviceBusinessHours',
  SERVICE_CONTACT_OPTIONS: 'serviceContactOptions',
  BOOKINGS: 'bookings',
  REVIEWS: 'reviews',
  FAVORITES: 'favorites',
  FAVORITE_PROVIDERS: 'favoriteProviders',
  SAVED_SEARCHES: 'savedSearches',
  RECENTLY_VIEWED_SERVICES: 'recentlyViewedServices',
  NEWSLETTER_SUBSCRIPTIONS: 'newsletterSubscriptions',
  REFERRALS: 'referrals',
  PROVIDER_KYC_DOCUMENTS: 'providerKycDocuments',
  FRAUD_REPORTS: 'fraudReports',
  ABUSE_DETECTIONS: 'abuseDetections',
});

export const DASHBOARD_BY_ROLE = Object.freeze({
  [ROLES.ADMIN]: '/admin/dashboard',
  [ROLES.PROVIDER]: '/provider/dashboard',
  [ROLES.CUSTOMER]: '/customer/dashboard',
});

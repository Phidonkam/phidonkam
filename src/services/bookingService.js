import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import { db } from '../app/firebase';
import { BOOKING_STATUS, COLLECTIONS } from '../constants/appConstants';

const toBooking = (snap) => ({ id: snap.id, ...snap.data() });
const counts = (items) => ({
  total: items.length,
  pending: items.filter((x) => x.status === BOOKING_STATUS.PENDING).length,
  accepted: items.filter((x) => x.status === BOOKING_STATUS.ACCEPTED).length,
  rejected: items.filter((x) => x.status === BOOKING_STATUS.REJECTED).length,
  completed: items.filter((x) => x.status === BOOKING_STATUS.COMPLETED).length,
  cancelled: items.filter((x) => x.status === BOOKING_STATUS.CANCELLED).length,
});

export async function createBooking(data) {
  const ref = await addDoc(collection(db, COLLECTIONS.BOOKINGS), { ...data, status: BOOKING_STATUS.PENDING, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return ref.id;
}
export async function getCustomerBookings(customerId) {
  const snap = await getDocs(query(collection(db, COLLECTIONS.BOOKINGS), where('customerId', '==', customerId), orderBy('createdAt', 'desc')));
  return snap.docs.map(toBooking);
}
export async function getCustomerBookingById(bookingId, customerId) {
  const snap = await getDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId));
  if (!snap.exists()) return null;
  const booking = toBooking(snap);
  return booking.customerId === customerId ? booking : null;
}
export async function cancelCustomerBooking(bookingId, customerId, reason = '') {
  const booking = await getCustomerBookingById(bookingId, customerId);
  if (!booking || ![BOOKING_STATUS.PENDING, BOOKING_STATUS.ACCEPTED].includes(booking.status)) throw new Error('This booking cannot be cancelled.');
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), { status: BOOKING_STATUS.CANCELLED, cancelledBy: customerId, cancelledAt: serverTimestamp(), cancellationReason: reason, updatedAt: serverTimestamp() });
}
export async function getProviderBookings(providerId) {
  const snap = await getDocs(query(collection(db, COLLECTIONS.BOOKINGS), where('providerId', '==', providerId), orderBy('createdAt', 'desc')));
  return snap.docs.map(toBooking);
}
export async function getProviderBookingById(bookingId, providerId) {
  const snap = await getDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId));
  if (!snap.exists()) return null;
  const booking = toBooking(snap);
  return booking.providerId === providerId ? booking : null;
}
export async function acceptBooking(bookingId, providerId) {
  const booking = await getProviderBookingById(bookingId, providerId);
  if (!booking || booking.status !== BOOKING_STATUS.PENDING) throw new Error('Only pending bookings can be accepted.');
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), { status: BOOKING_STATUS.ACCEPTED, acceptedAt: serverTimestamp(), updatedAt: serverTimestamp() });
}
export async function rejectBooking(bookingId, providerId, reason = '') {
  const booking = await getProviderBookingById(bookingId, providerId);
  if (!booking || booking.status !== BOOKING_STATUS.PENDING) throw new Error('Only pending bookings can be rejected.');
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), { status: BOOKING_STATUS.REJECTED, rejectionReason: reason, updatedAt: serverTimestamp() });
}
export async function completeBooking(bookingId, providerId) {
  const booking = await getProviderBookingById(bookingId, providerId);
  if (!booking || booking.status !== BOOKING_STATUS.ACCEPTED) throw new Error('Only accepted bookings can be completed.');
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), { status: BOOKING_STATUS.COMPLETED, completedAt: serverTimestamp(), updatedAt: serverTimestamp() });
}
export async function getCustomerBookingStats(customerId) { return counts(await getCustomerBookings(customerId)); }
export async function getProviderBookingStats(providerId) { return counts(await getProviderBookings(providerId)); }

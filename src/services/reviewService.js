import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore';
import { db } from '../app/firebase';
import { COLLECTIONS, REVIEW_STATUS } from '../constants/appConstants';
export async function hasReviewedBooking(bookingId, customerId) { const snap = await getDocs(query(collection(db, COLLECTIONS.REVIEWS), where('bookingId','==',bookingId), where('customerId','==',customerId))); return !snap.empty; }
export async function createReviewForBooking(data) { if (await hasReviewedBooking(data.bookingId, data.customerId)) throw new Error('You already reviewed this booking.'); const ref = await addDoc(collection(db, COLLECTIONS.REVIEWS), { ...data, status: REVIEW_STATUS.PENDING, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }); return ref.id; }
export async function getCustomerReviews(customerId) { const snap = await getDocs(query(collection(db, COLLECTIONS.REVIEWS), where('customerId','==',customerId))); return snap.docs.map((d) => ({ id: d.id, ...d.data() })); }
export async function getApprovedServiceReviews(serviceId) { const snap = await getDocs(query(collection(db, COLLECTIONS.REVIEWS), where('serviceId','==',serviceId), where('status','==',REVIEW_STATUS.APPROVED))); return snap.docs.map((d) => ({ id: d.id, ...d.data() })); }

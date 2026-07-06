import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../app/firebase';
import { COLLECTIONS } from '../constants/appConstants';

export function collectionRef(collectionName) {
  return collection(db, collectionName);
}

export function documentRef(collectionName, id) {
  return doc(db, collectionName, id);
}

export async function upsertDocument(collectionName, id, payload) {
  const ref = documentRef(collectionName, id);
  await setDoc(ref, {
    ...payload,
    updatedAt: serverTimestamp(),
    createdAt: payload.createdAt || serverTimestamp(),
  }, { merge: true });
  return ref;
}

export async function updateDocument(collectionName, id, payload) {
  await updateDoc(documentRef(collectionName, id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function removeDocument(collectionName, id) {
  await deleteDoc(documentRef(collectionName, id));
}

export async function getDocument(collectionName, id) {
  const snap = await getDoc(documentRef(collectionName, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getActiveCategories() {
  const snap = await getDocs(query(
    collectionRef(COLLECTIONS.CATEGORIES),
    where('isActive', '==', true),
    orderBy('name', 'asc'),
  ));
  return snap.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function getActiveLocations() {
  const snap = await getDocs(query(
    collectionRef(COLLECTIONS.LOCATIONS),
    where('isActive', '==', true),
    orderBy('name', 'asc'),
  ));
  return snap.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function getPublishedServices(maxItems = 12) {
  const snap = await getDocs(query(
    collectionRef(COLLECTIONS.SERVICES),
    where('approvalStatus', '==', 'approved'),
    where('status', '==', 'published'),
    orderBy('createdAt', 'desc'),
    limit(maxItems),
  ));
  return snap.docs.map((item) => ({ id: item.id, ...item.data() }));
}

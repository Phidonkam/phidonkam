import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../app/firebase';
import { COLLECTIONS } from '../constants/appConstants';

const KEY = 'phidonkam_recently_viewed_services';

function compact(service) {
  return { serviceId: service.id, title: service.title, image: service.images?.[0] || '', locationName: service.locationName, categoryName: service.categoryName, viewedAt: new Date().toISOString() };
}

export async function saveRecentlyViewedService(service, user) {
  if (!service?.id) return;
  const item = compact(service);
  if (user?.uid) {
    await setDoc(doc(db, COLLECTIONS.RECENTLY_VIEWED_SERVICES, `${user.uid}_${service.id}`), { ...item, userId: user.uid, viewedAt: serverTimestamp() }, { merge: true });
    return;
  }
  const current = JSON.parse(localStorage.getItem(KEY) || '[]').filter((entry) => entry.serviceId !== service.id);
  localStorage.setItem(KEY, JSON.stringify([item, ...current].slice(0, 10)));
}

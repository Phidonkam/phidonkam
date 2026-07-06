import { serverTimestamp } from 'firebase/firestore';
import { COLLECTIONS } from '../constants/appConstants';
import { seedCategories } from '../data/categories';
import { seedLocations } from '../data/locations';
import { sampleServices } from '../data/sampleServices';
import { upsertDocument } from './firestoreService';

export async function seedMarketplaceBaseData() {
  const timestamp = serverTimestamp();

  await Promise.all(seedCategories.map((category) => upsertDocument(
    COLLECTIONS.CATEGORIES,
    category.id,
    { ...category, createdAt: timestamp },
  )));

  await Promise.all(seedLocations.map((location) => upsertDocument(
    COLLECTIONS.LOCATIONS,
    location.id,
    { ...location, createdAt: timestamp },
  )));


  await Promise.all(sampleServices.map((service) => upsertDocument(
    COLLECTIONS.SERVICES,
    service.id,
    { ...service, createdAt: timestamp },
  )));

  return {
    categories: seedCategories.length,
    locations: seedLocations.length,
    services: sampleServices.length,
  };
}

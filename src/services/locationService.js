import { getActiveLocations as readActiveLocations } from './firestoreService';
import { seedLocations } from '../data/locations';

function normalizeLocation(location) {
  return {
    ...location,
    id: location.id || location.slug,
    slug: location.slug || location.id,
    name: location.name || location.title || 'Unnamed location',
  };
}

export async function getActiveLocations() {
  try {
    const locations = await readActiveLocations();
    if (Array.isArray(locations) && locations.length > 0) {
      return locations.map(normalizeLocation);
    }
  } catch (error) {
    console.warn('Could not load locations from Firestore. Using local seed locations.', error);
  }

  return seedLocations.map(normalizeLocation);
}

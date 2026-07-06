import { getActiveCategories as readActiveCategories } from './firestoreService';
import { seedCategories } from '../data/categories';

function normalizeCategory(category) {
  return {
    ...category,
    id: category.id || category.slug,
    slug: category.slug || category.id,
    name: category.name || category.title || 'Unnamed category',
  };
}

export async function getActiveCategories() {
  try {
    const categories = await readActiveCategories();
    if (Array.isArray(categories) && categories.length > 0) {
      return categories.map(normalizeCategory);
    }
  } catch (error) {
    console.warn('Could not load categories from Firestore. Using local seed categories.', error);
  }

  return seedCategories.map(normalizeCategory);
}

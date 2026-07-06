import { slugify, searchableText } from '../utils/slugify';

const image = (text) => `https://placehold.co/900x650/e0f2fe/0f172a?text=${encodeURIComponent(text)}`;

const rawServices = [
  ['electrician-shillong', 'Electrician in Shillong', 'U Electric ha Shillong', 'Electrician', 'Shillong', 'Bright Spark Electricals', 500, 'starting', true, true, 240, 4.8, 28, 'Professional wiring, inverter setup, switchboard repair, lighting installation, and emergency electrical work across Shillong.'],
  ['plumber-sohra', 'Plumber in Sohra', 'U Plumber ha Sohra', 'Plumber', 'Sohra', 'Sohra Pipe Care', 400, 'starting', true, false, 168, 4.6, 16, 'Leakage repair, tap fitting, bathroom plumbing, water tank connection, and pipe maintenance for homes and shops.'],
  ['carpenter-jowai', 'Carpenter in Jowai', 'U Carpenter ha Jowai', 'Carpenter', 'Jowai', 'Jowai Wood Works', 700, 'starting', false, false, 102, 4.5, 12, 'Door repair, custom shelves, cabinet fitting, furniture polishing, and practical woodwork services.'],
  ['house-cleaning-shillong', 'House Cleaning in Shillong', 'Pynkhuid Ïing ha Shillong', 'House Cleaning', 'Shillong', 'Clean Home Meghalaya', 1200, 'per visit', true, true, 310, 4.9, 40, 'Deep home cleaning, kitchen cleaning, bathroom cleaning, move-in/move-out cleaning, and regular maintenance.'],
  ['mobile-repair-tura', 'Mobile Repair in Tura', 'Mobile Repair ha Tura', 'Mobile Repair', 'Tura', 'Tura Mobile Clinic', 300, 'starting', true, false, 190, 4.7, 22, 'Screen, charging, battery, speaker, software, and basic mobile troubleshooting support.'],
  ['photographer-shillong', 'Photographer in Shillong', 'U Photographer ha Shillong', 'Photographer', 'Shillong', 'Hill Frame Studio', 3500, 'per event', false, true, 220, 4.8, 31, 'Event, portrait, birthday, engagement, product, and local business photography with quick delivery.'],
  ['tutor-nongpoh', 'Tutor in Nongpoh', 'U Tutor ha Nongpoh', 'Tutor', 'Nongpoh', 'Nongpoh Learning Support', 1500, 'monthly', true, false, 88, 4.4, 10, 'Home tuition and academic support for school students, computer basics, and exam preparation.'],
  ['computer-repair-nongstoin', 'Computer Repair in Nongstoin', 'Computer Repair ha Nongstoin', 'Computer Repair', 'Nongstoin', 'Nongstoin Tech Help', 600, 'starting', true, false, 132, 4.6, 14, 'Laptop formatting, desktop repair, printer setup, Wi-Fi troubleshooting, and software installation.'],
];

export const sampleServices = rawServices.map(([id, title, khasiTitle, categoryName, locationName, providerBusinessName, price, priceType, availableNow, isFeatured, viewsCount, averageRating, totalReviews, description]) => {
  const categorySlug = slugify(categoryName);
  const locationSlug = slugify(locationName);
  return {
    id,
    slug: id,
    providerId: 'sample-provider',
    providerName: 'Sample Provider',
    providerBusinessName,
    categoryName,
    categorySlug,
    categoryId: categorySlug,
    locationName,
    locationSlug,
    locationId: locationSlug,
    title,
    khasiTitle,
    description,
    price,
    priceType,
    status: 'published',
    approvalStatus: 'approved',
    availableNow,
    isFeatured,
    isProviderVerified: true,
    viewsCount,
    averageRating,
    totalReviews,
    contactPhone: '+919999999999',
    whatsappNumber: '+919999999999',
    images: [image(title), image(`${categoryName} Service`), image(locationName)],
    businessHours: ['Monday - Saturday: 9:00 AM - 6:00 PM', 'Sunday: Emergency calls only'],
    searchKeywords: searchableText(title, khasiTitle, description, categoryName, locationName, providerBusinessName),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
});

import { slugify, searchableText } from '../utils/slugify';

const rawLocations = [
  ['Shillong', 'Shillong', 'East Khasi Hills'],
  ['Sohra', 'Sohra', 'East Khasi Hills'],
  ['Jowai', 'Jowai', 'West Jaintia Hills'],
  ['Nongpoh', 'Nongpoh', 'Ri Bhoi'],
  ['Tura', 'Tura', 'West Garo Hills'],
  ['Nongstoin', 'Nongstoin', 'West Khasi Hills'],
  ['Williamnagar', 'Williamnagar', 'East Garo Hills'],
  ['Mawkyrwat', 'Mawkyrwat', 'South West Khasi Hills'],
];

export const seedLocations = rawLocations.map(([name, localName, district]) => ({
  id: slugify(name),
  name,
  slug: slugify(name),
  localName,
  district,
  seoTitle: `Local Services in ${name} | PHIDONKAM`,
  metaDescription: `Find verified electricians, plumbers, cleaners, tutors and more in ${name}, Meghalaya.`,
  searchKeywords: searchableText(name, localName, district, 'Meghalaya local services PHIDONKAM'),
  isActive: true,
}));

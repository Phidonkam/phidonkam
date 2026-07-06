import { slugify, searchableText } from '../utils/slugify';

const rawCategories = [
  ['Electrician', 'U Electric', 'Wiring, repair, installation and electrical maintenance', '⚡'],
  ['Plumber', 'U Plumber', 'Pipe repair, water fitting, leakage and bathroom work', '🚿'],
  ['Carpenter', 'U Carpenter', 'Furniture repair, wood work, door and cabinet services', '🪚'],
  ['Painter', 'U Painter', 'Home painting, wall finishing and repainting services', '🎨'],
  ['House Cleaning', 'Pynkhuid Ïing', 'Deep cleaning, regular home cleaning and move-in cleaning', '🧹'],
  ['Driver', 'U Driver', 'Local drivers, temporary drivers and travel support', '🚗'],
  ['Photographer', 'U Photographer', 'Event, wedding, portrait and product photography', '📸'],
  ['Tutor', 'U Tutor', 'Home tuition, coaching and academic support', '📚'],
  ['Computer Repair', 'Computer Repair', 'Laptop, desktop, printer and software support', '💻'],
  ['Mobile Repair', 'Mobile Repair', 'Phone screen, battery, charging and software repair', '📱'],
  ['Event Planner', 'Event Planner', 'Birthday, wedding, church and community event planning', '🎉'],
];

export const seedCategories = rawCategories.map(([name, khasiName, description, icon]) => ({
  id: slugify(name),
  name,
  slug: slugify(name),
  khasiName,
  description,
  icon,
  seoTitle: `${name} Services in Meghalaya | PHIDONKAM`,
  metaDescription: `Find trusted ${name.toLowerCase()} service providers across Meghalaya with PHIDONKAM.`,
  searchKeywords: searchableText(name, khasiName, description, 'Meghalaya PHIDONKAM'),
  isActive: true,
}));

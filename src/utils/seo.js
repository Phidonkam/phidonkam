export function setSeo({ title, description }) {
  if (title) document.title = title;
  if (description) {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', description);
  }
}
export function buildPageTitle(parts = []) { return [...parts.filter(Boolean), 'PHIDONKAM'].join(' | '); }
export function buildMetaDescription(text) { return String(text || 'Find trusted local services across Meghalaya with PHIDONKAM.').slice(0, 155); }
export function buildLocationSeo(location) { const name = location?.name || 'Meghalaya'; return { title: buildPageTitle([`Trusted services in ${name}`]), description: buildMetaDescription(`Find verified electricians, plumbers, cleaners, tutors, repair workers and other local service providers in ${name}, Meghalaya.`) }; }
export function buildCategorySeo(category) { const name = category?.name || 'Local'; return { title: buildPageTitle([`${name} services near you`]), description: buildMetaDescription(`Compare trusted ${name.toLowerCase()} service providers in Meghalaya. View service details, contact providers and book locally on PHIDONKAM.`) }; }
export function buildCategoryLocationSeo(category, location) { const cat = category?.name || 'Services'; const loc = location?.name || 'Meghalaya'; return { title: buildPageTitle([`${cat} in ${loc}`]), description: buildMetaDescription(`Find trusted ${cat.toLowerCase()} providers in ${loc}, Meghalaya. Browse approved PHIDONKAM services and contact local providers.`) }; }

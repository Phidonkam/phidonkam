export default function ServiceFilters({ filters, categories, locations, onChange }) {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  return <div className="card grid gap-3 p-4 md:grid-cols-5">
    <input className="input md:col-span-2" value={filters.search || ''} onChange={(event) => set('search', event.target.value)} placeholder="Search services" />
    <select className="input" value={filters.category || ''} onChange={(event) => set('category', event.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item.id} value={item.slug || item.id}>{item.name}</option>)}</select>
    <select className="input" value={filters.location || ''} onChange={(event) => set('location', event.target.value)}><option value="">All locations</option>{locations.map((item) => <option key={item.id} value={item.slug || item.id}>{item.name}</option>)}</select>
    <select className="input" value={filters.sort || 'newest'} onChange={(event) => set('sort', event.target.value)}><option value="newest">Newest</option><option value="popular">Popular</option><option value="rating">Rating</option><option value="price_low">Price low</option><option value="price_high">Price high</option></select>
    <label className="flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 md:col-span-5"><input type="checkbox" checked={filters.availableNow === 'true'} onChange={(event) => set('availableNow', event.target.checked ? 'true' : '')}/><span className="font-semibold">Available now only</span></label>
  </div>;
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ServiceCard from '../../components/services/ServiceCard';
import ServiceCardSkeleton from '../../components/services/ServiceCardSkeleton';
import { seedCategories } from '../../data/categories';
import { seedLocations } from '../../data/locations';
import { getActiveCategories } from '../../services/categoryService';
import { getActiveLocations } from '../../services/locationService';
import { getAvailableNowServices, getFeaturedServices, getPopularServices, getRecentlyAddedServices } from '../../services/serviceService';

function Section({ title, eyebrow, children, action }) {
  return <section className="container-safe py-10"><div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-wide text-brand-700">{eyebrow}</p><h2 className="text-2xl font-black md:text-3xl">{title}</h2></div>{action}</div><div className="mt-5">{children}</div></section>;
}

function ServiceRow({ services, loading }) {
  if (loading) return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <ServiceCardSkeleton key={index} />)}</div>;
  if (!services.length) return <div className="card p-5 text-slate-600">No services found yet. Use the admin seed page to add sample services.</div>;
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>;
}

export default function HomePage(){
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [categories, setCategories] = useState(seedCategories);
  const [locations, setLocations] = useState(seedLocations);
  const [services, setServices] = useState({ featured: [], popular: [], recent: [], available: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [categoryData, locationData, featured, popular, recent, available] = await Promise.all([
          getActiveCategories(), getActiveLocations(), getFeaturedServices(), getPopularServices(), getRecentlyAddedServices(), getAvailableNowServices(),
        ]);
        if (!active) return;
        setCategories(categoryData.length ? categoryData : seedCategories);
        setLocations(locationData.length ? locationData : seedLocations);
        setServices({ featured, popular, recent, available });
      } catch {
        if (active) setServices({ featured: [], popular: [], recent: [], available: [] });
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const categoryCards = useMemo(() => categories.slice(0, 8), [categories]);
  const locationCards = useMemo(() => locations.slice(0, 8), [locations]);
  const submit = (event) => { event.preventDefault(); const params = new URLSearchParams(); if (search.trim()) params.set('search', search.trim()); if (location) params.set('location', location); navigate(`/services?${params.toString()}`); };

  return <>
    <section className="overflow-hidden bg-gradient-to-br from-brand-50 via-white to-emerald-50"><div className="container-safe grid gap-8 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20"><div className="min-w-0"><p className="font-bold text-accent-500">Meghalaya Local Service Marketplace</p><h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">Find trusted local service providers near you.</h1><p className="mt-5 max-w-xl text-lg text-slate-600">Search electricians, plumbers, cleaners, tutors, photographers and more across Shillong, Sohra, Jowai, Tura and other Meghalaya locations.</p><form onSubmit={submit} className="card mt-7 grid gap-3 p-3 sm:grid-cols-[1fr_180px_auto]"><input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="What service do you need?"/><select className="input" value={location} onChange={(e) => setLocation(e.target.value)}><option value="">All locations</option>{locations.map((item) => <option key={item.id} value={item.slug || item.id}>{item.name}</option>)}</select><button className="btn-primary" type="submit">Search</button></form></div><div className="card min-w-0 p-5"><div className="rounded-3xl bg-brand-700 p-6 text-white"><p className="text-sm font-bold uppercase text-brand-100">For providers</p><h2 className="mt-2 text-3xl font-black">Grow your local service business.</h2><p className="mt-3 text-brand-50">Create your PHIDONKAM profile, get discovered, and receive WhatsApp leads from local customers.</p><Link className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-white px-4 font-bold text-brand-700" to="/register">Become a Provider</Link></div></div></div></section>
    <Section title="Popular Categories" eyebrow="Service Types"><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{categoryCards.map((category)=><Link to={`/services?category=${category.slug || category.id}`} className="card min-w-0 p-4 transition hover:shadow-md" key={category.id}><div className="text-2xl">{category.icon}</div><h3 className="mt-2 truncate font-bold">{category.name}</h3><p className="mt-1 line-clamp-2 text-sm text-slate-600">{category.description}</p></Link>)}</div></Section>
    <Section title="Locations in Meghalaya" eyebrow="Coverage"><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{locationCards.map((item)=><Link to={`/meghalaya/${item.slug || item.id}`} className="card min-w-0 p-4 transition hover:shadow-md" key={item.id}><h3 className="truncate font-bold">{item.name}</h3><p className="mt-1 text-sm text-slate-600">{item.district}</p></Link>)}</div></Section>
    <Section title="Featured Services" eyebrow="Recommended" action={<Link to="/services?sort=popular" className="btn-outline">View all</Link>}><ServiceRow services={services.featured} loading={loading}/></Section>
    <Section title="Popular Services" eyebrow="Trending"><ServiceRow services={services.popular} loading={loading}/></Section>
    <Section title="Recently Added" eyebrow="Fresh listings"><ServiceRow services={services.recent} loading={loading}/></Section>
    <Section title="Available Now" eyebrow="Fast help"><ServiceRow services={services.available} loading={loading}/></Section>
    <section className="container-safe py-10"><div className="grid gap-4 md:grid-cols-3"><div className="card p-5"><h3 className="font-black">Local first</h3><p className="mt-2 text-slate-600">Built for Meghalaya towns and trusted local providers.</p></div><div className="card p-5"><h3 className="font-black">Easy contact</h3><p className="mt-2 text-slate-600">Use WhatsApp or call buttons to reach providers quickly.</p></div><div className="card p-5"><h3 className="font-black">Verified growth</h3><p className="mt-2 text-slate-600">Provider verification and approval workflows are ready for future phases.</p></div></div></section>
    <section className="container-safe py-10"><div className="card grid gap-4 bg-slate-950 p-6 text-white md:grid-cols-[1fr_auto] md:items-center"><div><h2 className="text-2xl font-black">Get PHIDONKAM updates</h2><p className="mt-2 text-slate-300">Newsletter signup UI is ready for Firebase integration in the next phase.</p></div><div className="flex flex-col gap-2 sm:flex-row"><input className="input text-slate-950" placeholder="Your email"/><button className="btn-primary bg-white text-slate-950 hover:bg-slate-100">Subscribe</button></div></div></section>
  </>;
}

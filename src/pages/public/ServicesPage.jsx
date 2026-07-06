import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import EmptyState from '../../components/common/EmptyState';
import ServiceCard from '../../components/services/ServiceCard';
import ServiceCardSkeleton from '../../components/services/ServiceCardSkeleton';
import ServiceFilters from '../../components/services/ServiceFilters';
import { seedCategories } from '../../data/categories';
import { seedLocations } from '../../data/locations';
import { getActiveCategories } from '../../services/categoryService';
import { getActiveLocations } from '../../services/locationService';
import { filterServices, getApprovedServices } from '../../services/serviceService';
import { useAuth } from '../../context/AuthContext';
import { saveSearch } from '../../services/savedSearchService';

export default function ServicesPage({ forcedLocation = "" }){
  const [params, setParams] = useSearchParams();
  const { currentUser, isCustomer } = useAuth();
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState(seedCategories);
  const [locations, setLocations] = useState(seedLocations);
  const [loading, setLoading] = useState(true);
  const filters = useMemo(() => ({ search: params.get('search') || '', category: params.get('category') || '', location: forcedLocation || params.get('location') || '', availableNow: params.get('availableNow') || '', sort: params.get('sort') || 'newest' }), [params]);

  useEffect(() => { let active = true; async function load(){ try { const [serviceData, categoryData, locationData] = await Promise.all([getApprovedServices(), getActiveCategories(), getActiveLocations()]); if (!active) return; setServices(serviceData); setCategories(categoryData.length ? categoryData : seedCategories); setLocations(locationData.length ? locationData : seedLocations); } finally { if (active) setLoading(false); } } load(); return () => { active = false; }; }, []);
  const filtered = useMemo(() => filterServices(services, filters), [services, filters]);
  const updateFilters = (next) => { const search = new URLSearchParams(); Object.entries(next).forEach(([key, value]) => { if (value) search.set(key, value); }); setParams(search); };
  async function handleSaveSearch(){ if(!currentUser){toast.error('Please login to save searches.'); return;} if(!isCustomer){toast.error('Only customers can save searches.'); return;} await saveSearch(currentUser.uid, filters); toast.success('Search saved'); }

  return <section className="container-safe py-8"><div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-wide text-brand-700">Browse Marketplace</p><h1 className="text-3xl font-black md:text-4xl">Services</h1><p className="mt-2 text-slate-600">Search and filter approved PHIDONKAM services.</p></div><div className="flex flex-wrap items-center gap-2"><button className="btn-outline" type="button" onClick={handleSaveSearch}>Save Search</button><p className="font-bold text-slate-700">{loading ? 'Loading...' : `${filtered.length} result${filtered.length === 1 ? '' : 's'}`}</p></div></div><div className="mt-6"><ServiceFilters filters={filters} categories={categories} locations={locations} onChange={updateFilters}/></div>{loading ? <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <ServiceCardSkeleton key={index}/>)}</div> : filtered.length ? <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((service) => <ServiceCard key={service.id} service={service}/>)}</div> : <div className="mt-6"><EmptyState title="No matching services" description="Try a different keyword, category, location, or turn off available now."/></div>}</section>;
}

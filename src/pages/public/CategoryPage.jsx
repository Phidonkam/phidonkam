import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import CardSkeleton from '../../components/common/CardSkeleton';
import ServiceCard from '../../components/services/ServiceCard';
import Breadcrumb from '../../components/common/Breadcrumb';
import PageHeader from '../../components/common/PageHeader';
import { seedCategories } from '../../data/categories';
import { seedLocations } from '../../data/locations';
import { getActiveCategories } from '../../services/categoryService';
import { getActiveLocations } from '../../services/locationService';
import { filterServices, getApprovedServices } from '../../services/serviceService';
import { buildCategorySeo, setSeo } from '../../utils/seo';

export default function CategoryPage(){
  const { categorySlug } = useParams();
  const [categories,setCategories]=useState(seedCategories); const [locations,setLocations]=useState(seedLocations); const [services,setServices]=useState([]); const [loading,setLoading]=useState(true);
  const category = useMemo(()=>categories.find(c=>c.slug===categorySlug || c.id===categorySlug),[categories,categorySlug]);
  useEffect(()=>{let alive=true; async function load(){try{const [cats,locs,svcs]=await Promise.all([getActiveCategories(),getActiveLocations(),getApprovedServices()]); if(!alive)return; setCategories(cats?.length?cats:seedCategories); setLocations(locs?.length?locs:seedLocations); setServices(svcs);} finally{if(alive)setLoading(false)}} load(); return()=>{alive=false}},[]);
  useEffect(()=>{setSeo(buildCategorySeo(category));},[category]);
  const matching = useMemo(()=>filterServices(services,{category:categorySlug}).slice(0,12),[services,categorySlug]);
  return <section className="container-safe py-8"><Breadcrumb items={[{label:'Categories'},{label:category?.name || categorySlug}]}/><PageHeader eyebrow="Category" title={`${category?.name || 'Local'} services near you`} description={category?.description || 'Browse trusted services from local providers across Meghalaya.'} actions={<Link className="btn-primary" to={`/services?category=${categorySlug}`}>View all</Link>}/>
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]"><div className="min-w-0"><h2 className="mb-4 text-xl font-black">Featured services</h2>{loading?<div className="grid gap-4 sm:grid-cols-2">{[1,2,3,4].map(i=><CardSkeleton key={i}/>)}</div>:matching.length?<div className="grid gap-4 sm:grid-cols-2">{matching.map(s=><ServiceCard key={s.id} service={s}/>)}</div>:<EmptyState title="No services yet" description="Providers can join PHIDONKAM and list this category soon."/>}</div><aside className="card h-fit p-5"><h2 className="text-lg font-black">Available locations</h2><div className="mt-3 flex flex-wrap gap-2">{locations.map(l=><Link key={l.id} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold hover:border-emerald-500" to={`/meghalaya/${l.slug}/${categorySlug}`}>{l.name}</Link>)}</div><h2 className="mt-6 text-lg font-black">FAQ</h2><div className="mt-3 space-y-3 text-sm text-slate-600"><p><b>How do I contact a provider?</b><br/>Open a service page and use the call, WhatsApp, or booking options.</p><p><b>Are services verified?</b><br/>Public listings are approved by admin before appearing.</p></div></aside></div></section>
}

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
import { buildLocationSeo, setSeo } from '../../utils/seo';

export default function LocationPage(){
 const { locationSlug }=useParams(); const [categories,setCategories]=useState(seedCategories); const [locations,setLocations]=useState(seedLocations); const [services,setServices]=useState([]); const [loading,setLoading]=useState(true);
 const location=useMemo(()=>locations.find(l=>l.slug===locationSlug || l.id===locationSlug),[locations,locationSlug]);
 useEffect(()=>{let alive=true; async function load(){try{const [cats,locs,svcs]=await Promise.all([getActiveCategories(),getActiveLocations(),getApprovedServices()]); if(!alive)return; setCategories(cats?.length?cats:seedCategories); setLocations(locs?.length?locs:seedLocations); setServices(svcs);} finally{if(alive)setLoading(false)}} load(); return()=>{alive=false}},[]);
 useEffect(()=>{setSeo(buildLocationSeo(location));},[location]);
 const matching=useMemo(()=>filterServices(services,{location:locationSlug}).slice(0,12),[services,locationSlug]);
 return <section className="container-safe py-8"><Breadcrumb items={[{label:'Locations'},{label:location?.name || locationSlug}]}/><PageHeader eyebrow="Location" title={`Find trusted services in ${location?.name || 'Meghalaya'}`} description={`Browse local providers${location?.district ? ` in ${location.district}` : ''}. Compare categories, view services, and contact providers.`} actions={<Link className="btn-primary" to={`/services?location=${locationSlug}`}>Browse services</Link>}/>
 <div className="grid gap-4 lg:grid-cols-[1fr_320px]"><div className="min-w-0"><h2 className="mb-4 text-xl font-black">Services in {location?.name || 'this location'}</h2>{loading?<div className="grid gap-4 sm:grid-cols-2">{[1,2,3,4].map(i=><CardSkeleton key={i}/>)}</div>:matching.length?<div className="grid gap-4 sm:grid-cols-2">{matching.map(s=><ServiceCard key={s.id} service={s}/>)}</div>:<EmptyState title="No services listed yet" description="This location page is ready for providers to add approved services."/>}</div><aside className="card h-fit p-5"><h2 className="text-lg font-black">Popular categories</h2><div className="mt-3 grid gap-2">{categories.slice(0,8).map(c=><Link key={c.id} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:border-emerald-500" to={`/meghalaya/${locationSlug}/${c.slug}`}>{c.icon} {c.name}</Link>)}</div><h2 className="mt-6 text-lg font-black">Become a provider</h2><p className="mt-2 text-sm text-slate-600">Grow your local business in {location?.name || 'Meghalaya'} with PHIDONKAM.</p><Link className="btn-outline mt-4 w-full" to="/register/provider">Join as provider</Link></aside></div></section>
}

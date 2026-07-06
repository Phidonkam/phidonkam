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
import { buildCategoryLocationSeo, setSeo } from '../../utils/seo';

export default function CategoryLocationPage(){
 const { locationSlug, categorySlug }=useParams(); const [categories,setCategories]=useState(seedCategories); const [locations,setLocations]=useState(seedLocations); const [services,setServices]=useState([]); const [loading,setLoading]=useState(true);
 const category=useMemo(()=>categories.find(c=>c.slug===categorySlug || c.id===categorySlug),[categories,categorySlug]); const location=useMemo(()=>locations.find(l=>l.slug===locationSlug || l.id===locationSlug),[locations,locationSlug]);
 useEffect(()=>{let alive=true; async function load(){try{const [cats,locs,svcs]=await Promise.all([getActiveCategories(),getActiveLocations(),getApprovedServices()]); if(!alive)return; setCategories(cats?.length?cats:seedCategories); setLocations(locs?.length?locs:seedLocations); setServices(svcs);} finally{if(alive)setLoading(false)}} load(); return()=>{alive=false}},[]);
 useEffect(()=>{setSeo(buildCategoryLocationSeo(category,location));},[category,location]);
 const matching=useMemo(()=>filterServices(services,{category:categorySlug,location:locationSlug}).slice(0,12),[services,categorySlug,locationSlug]);
 return <section className="container-safe py-8"><Breadcrumb items={[{label:location?.name || locationSlug,to:`/meghalaya/${locationSlug}`},{label:category?.name || categorySlug}]}/><PageHeader eyebrow="Local services" title={`${category?.name || 'Services'} in ${location?.name || 'Meghalaya'}`} description="Find approved local providers with service details, ratings, booking options, and WhatsApp contact." actions={<Link className="btn-primary" to={`/services?location=${locationSlug}&category=${categorySlug}`}>Filter marketplace</Link>}/><div className="card mb-5 p-4 text-sm text-slate-600"><b className="text-slate-900">Local trust:</b> PHIDONKAM listings are designed for Meghalaya customers and providers. Approved services are reviewed before going public.</div>{loading?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3,4,5,6].map(i=><CardSkeleton key={i}/>)}</div>:matching.length?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{matching.map(s=><ServiceCard key={s.id} service={s}/>)}</div>:<EmptyState title="No matching services yet" description="Try another location/category or register as a provider to list this service."/>}<div className="mt-8 card p-5"><h2 className="text-xl font-black">FAQ</h2><div className="mt-3 grid gap-4 text-sm text-slate-600 md:grid-cols-3"><p><b>Can I book online?</b><br/>Yes, customers can request bookings from service details pages.</p><p><b>Can I contact by WhatsApp?</b><br/>Providers can add WhatsApp contact when creating services.</p><p><b>How are services approved?</b><br/>Admin reviews providers and services before public visibility.</p></div></div></section>
}

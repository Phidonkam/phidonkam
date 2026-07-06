import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProviderServiceById } from '../../services/providerServiceService';
import ServiceGallery from '../../components/services/ServiceGallery';
import ApprovalStatusBadge from '../../components/provider/ApprovalStatusBadge';
import ServiceStatusBadge from '../../components/provider/ServiceStatusBadge';
import PageLoader from '../../components/common/PageLoader';

export default function ProviderServicePreviewPage() {
  const { serviceId } = useParams(); const { currentUser } = useAuth(); const [service,setService] = useState(null); const [loading,setLoading] = useState(true);
  useEffect(()=>{ if(currentUser?.uid) getProviderServiceById(serviceId,currentUser.uid).then(setService).finally(()=>setLoading(false)); },[currentUser?.uid,serviceId]);
  if (loading) return <PageLoader/>; if (!service) return <div className="card p-6">Service not found.</div>;
  return <div className="space-y-5"><div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm font-medium text-blue-800">Preview mode — this is how your service will appear after approval.</div><div className="flex flex-wrap gap-2"><ServiceStatusBadge status={service.status}/><ApprovalStatusBadge status={service.approvalStatus}/><Link className="btn-outline" to={`/provider/services/${service.id}/edit`}>Edit service</Link></div><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]"><ServiceGallery images={(service.images || []).map((i)=>i.url)}/><div className="card p-5"><h1 className="text-2xl font-bold">{service.title}</h1>{service.khasiTitle && <p className="mt-1 text-brand-700">{service.khasiTitle}</p>}<p className="mt-3 text-slate-600">{service.description}</p><dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-slate-500">Category</dt><dd className="font-semibold">{service.categoryName}</dd></div><div><dt className="text-slate-500">Location</dt><dd className="font-semibold">{service.locationName}</dd></div><div><dt className="text-slate-500">Price</dt><dd className="font-semibold">{service.priceType === 'negotiable' ? 'Negotiable' : `₹${service.price}`}</dd></div><div><dt className="text-slate-500">Contact</dt><dd className="font-semibold">{service.contactPhone}</dd></div></dl></div></div></div>;
}

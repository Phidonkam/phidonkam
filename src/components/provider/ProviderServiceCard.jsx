import { Link } from 'react-router-dom';
import ApprovalStatusBadge from './ApprovalStatusBadge';
import ServiceStatusBadge from './ServiceStatusBadge';
const placeholder = 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80';
export default function ProviderServiceCard({ service, onDelete, onSubmit, onInactive }) {
  const primary = (service.images || []).find((image) => image.isPrimary) || service.images?.[0];
  return <article className="card overflow-hidden">
    <div className="grid gap-0 md:grid-cols-[220px_1fr]">
      <img src={primary?.url || placeholder} alt={service.title} className="h-48 w-full object-cover md:h-full"/>
      <div className="min-w-0 p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0"><h3 className="truncate text-lg font-bold text-slate-900">{service.title}</h3><p className="text-sm text-slate-500">{service.categoryName} • {service.locationName}</p></div>
          <div className="flex flex-wrap gap-2"><ServiceStatusBadge status={service.status}/><ApprovalStatusBadge status={service.approvalStatus}/></div>
        </div>
        <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-4"><span>₹{service.price || 'Negotiable'}</span><span>{service.viewsCount || 0} views</span><span>⭐ {service.averageRating || 0}</span><span>{service.totalReviews || 0} reviews</span></div>
        {service.approvalStatus === 'rejected' && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">Rejected: {service.rejectionReason || 'Please edit and resubmit.'}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {service.approvalStatus === 'approved' && service.status === 'published' && <Link className="btn-outline" to={`/services/${service.id}`}>Public page</Link>}
          <Link className="btn-outline" to={`/provider/services/${service.id}/preview`}>Preview</Link>
          <Link className="btn-outline" to={`/provider/services/${service.id}/edit`}>Edit</Link>
          {service.approvalStatus !== 'pending' && <button type="button" className="btn-outline" onClick={()=>onSubmit?.(service)}>Submit</button>}
          {service.status !== 'inactive' && <button type="button" className="btn-outline" onClick={()=>onInactive?.(service)}>Inactive</button>}
          <button type="button" className="btn-outline text-red-600 hover:border-red-300 hover:text-red-700" onClick={()=>onDelete?.(service)}>Delete</button>
        </div>
      </div>
    </div>
  </article>;
}

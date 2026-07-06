import { Link } from 'react-router-dom';
import { createWhatsAppContactLink } from '../../utils/whatsapp';

export default function ServiceCard({ service }) {
  const primaryImage = (service.images || []).find((item) => item?.isPrimary) || service.images?.[0];
  const image = (typeof primaryImage === 'string' ? primaryImage : primaryImage?.url) || 'https://placehold.co/800x600/e2e8f0/334155?text=PHIDONKAM';
  const message = `Hi, I found your ${service.title} service on PHIDONKAM. I want to know more.`;
  return <article className="card group min-w-0 overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
    <Link to={`/services/${service.slug || service.id}`} className="block min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100"><img src={image} alt={service.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2 text-xs font-bold">
          {service.isFeatured ? <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-800">Featured</span> : null}
          {service.availableNow ? <span className="rounded-full bg-emerald-100 px-2 py-1 text-emerald-800">Available now</span> : null}
        </div>
      </div>
    </Link>
    <div className="min-w-0 p-4">
      <div className="flex min-w-0 items-start justify-between gap-2"><div className="min-w-0"><Link to={`/services/${service.slug || service.id}`} className="line-clamp-1 text-lg font-black hover:text-brand-700">{service.title}</Link>{service.khasiTitle ? <p className="mt-0.5 truncate text-sm text-slate-500">{service.khasiTitle}</p> : null}</div>{service.isProviderVerified ? <span className="shrink-0 rounded-full bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700">Verified</span> : null}</div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-slate-600"><span>{service.categoryName}</span><span>•</span><span>{service.locationName}</span></div>
      <p className="mt-2 truncate text-sm text-slate-600">{service.providerBusinessName || service.providerName}</p>
      <div className="mt-3 flex items-center gap-1 text-sm"><span className="text-amber-500">★</span><span className="font-bold">{service.averageRating || 'New'}</span><span className="text-slate-500">({service.totalReviews || 0} reviews)</span></div>
      <div className="mt-4 flex min-w-0 flex-col gap-3 xs:flex-row sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="text-xs uppercase tracking-wide text-slate-500">Starting</p><p className="truncate text-xl font-black">₹{service.price || 0} <span className="text-sm font-semibold text-slate-500">{service.priceType}</span></p></div><div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:flex">
        {service.whatsappNumber ? <a href={createWhatsAppContactLink(service.whatsappNumber, message)} target="_blank" rel="noreferrer" className="btn-outline min-w-0 px-3">WhatsApp</a> : null}
        <Link to={`/services/${service.slug || service.id}`} className="btn-primary min-w-0 px-3">View Service</Link>
      </div></div>
    </div>
  </article>;
}

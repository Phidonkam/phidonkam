import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import EmptyState from '../../components/common/EmptyState';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import ServiceCard from '../../components/services/ServiceCard';
import ServiceGallery from '../../components/services/ServiceGallery';
import BookingForm from '../../components/bookings/BookingForm';
import LoginPromptModal from '../../components/common/LoginPromptModal';
import { useAuth } from '../../context/AuthContext';
import { createWhatsAppContactLink, createWhatsAppShareLink } from '../../utils/whatsapp';
import { getApprovedServices, getServiceBySlug, incrementServiceView } from '../../services/serviceService';
import { saveRecentlyViewedService } from '../../services/recentlyViewedService';
import { addFavoriteService, isServiceFavorited, removeFavoriteService } from '../../services/favoriteService';
import { addFavoriteProvider, isProviderFavorited, removeFavoriteProvider } from '../../services/favoriteProviderService';
import { getApprovedServiceReviews } from '../../services/reviewService';

export default function ServiceDetailsPage(){
  const { id } = useParams();
  const { user, currentUser, isCustomer } = useAuth();
  const [service, setService] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [providerFavorite, setProviderFavorite] = useState(false);

  useEffect(() => { let active = true; async function load(){ try { const found = await getServiceBySlug(id); if (!active) return; setService(found); if (found) { incrementServiceView(found.id); saveRecentlyViewedService(found, user); const [all, approvedReviews] = await Promise.all([getApprovedServices(), getApprovedServiceReviews(found.id).catch(() => [])]); if (active) { setSimilar(all.filter((item) => item.id !== found.id && item.categorySlug === found.categorySlug).slice(0, 4)); setReviews(approvedReviews); } if (currentUser?.uid) { setFavorite(await isServiceFavorited(currentUser.uid, found.id).catch(() => false)); if (found.providerId) setProviderFavorite(await isProviderFavorited(currentUser.uid, found.providerId).catch(() => false)); } } } finally { if (active) setLoading(false); } } load(); return () => { active = false; }; }, [id, user, currentUser]);

  const contactMessage = useMemo(() => service ? `Hi, I found your ${service.title} service on PHIDONKAM. I want to know more.` : '', [service]);
  async function toggleFavorite(){ if(!currentUser){toast.error('Please login to save favorites.'); return;} if(!isCustomer){toast.error('Only customers can save favorites.'); return;} if(favorite){ await removeFavoriteService(currentUser.uid, service.id); setFavorite(false); toast.success('Removed from favorites'); } else { await addFavoriteService(currentUser.uid, service); setFavorite(true); toast.success('Added to favorites'); }}
  async function toggleProviderFavorite(){ if(!currentUser){toast.error('Please login to save providers.'); return;} if(!isCustomer){toast.error('Only customers can save providers.'); return;} if(providerFavorite){ await removeFavoriteProvider(currentUser.uid, service.providerId); setProviderFavorite(false); toast.success('Provider removed'); } else { await addFavoriteProvider(currentUser.uid, service); setProviderFavorite(true); toast.success('Provider saved'); }}
  function bookClick(){ if(!currentUser){ setShowBooking(true); return; } if(!isCustomer){ toast.error('Only customer accounts can book services.'); return; } setShowBooking(true); }

  if (loading) return <section className="container-safe py-8"><LoadingSkeleton className="h-96"/></section>;
  if (!service) return <section className="container-safe py-8"><EmptyState title="Service not found" description="This service may be unavailable, unpublished, or removed." action={<Link to="/services" className="btn-primary">Back to services</Link>}/></section>;

  const businessHours = service.businessHours && !Array.isArray(service.businessHours) ? Object.entries(service.businessHours).map(([day, item]) => `${day}: ${item?.isClosed ? 'Closed' : `${item?.opensAt || '--'} - ${item?.closesAt || '--'}`}`) : (service.businessHours || ['Business hours not added yet.']);

  return <section className="container-safe py-8">
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]"><ServiceGallery images={service.images} title={service.title}/><div className="min-w-0"><div className="flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{service.categoryName}</span><span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{service.locationName}</span>{service.isProviderVerified ? <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">Verified Provider</span> : null}{service.availableNow ? <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">Available Now</span> : null}</div><h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">{service.title}</h1>{service.khasiTitle ? <p className="mt-2 text-lg text-slate-500">{service.khasiTitle}</p> : null}<div className="mt-4 flex flex-wrap items-center gap-3"><span className="text-amber-500">★</span><span className="font-bold">{service.averageRating || 'New'}</span><span className="text-slate-500">({service.totalReviews || 0} reviews)</span></div><div className="card mt-5 p-5"><p className="text-sm font-bold uppercase tracking-wide text-slate-500">Provider</p><h2 className="mt-1 text-xl font-black">{service.providerBusinessName || service.providerName}</h2><p className="mt-3 text-sm text-slate-600">Price</p><p className="text-3xl font-black">₹{service.price} <span className="text-base font-semibold text-slate-500">{service.priceType}</span></p></div><p className="mt-5 leading-7 text-slate-700">{service.description}</p><div className="mt-5"><h3 className="font-black">Business hours</h3><div className="mt-2 space-y-1 text-slate-600">{businessHours.map((item) => <p key={item}>{item}</p>)}</div></div><div className="mt-6 grid gap-3 min-[420px]:grid-cols-2"><a className="btn-primary" href={createWhatsAppContactLink(service.whatsappNumber || service.contactPhone, contactMessage)} target="_blank" rel="noreferrer">WhatsApp Provider</a>{service.contactPhone ? <a className="btn-outline" href={`tel:${service.contactPhone}`}>Call Provider</a> : null}<a className="btn-outline" href={createWhatsAppShareLink('Check out this service on PHIDONKAM')} target="_blank" rel="noreferrer">Share on WhatsApp</a><button className="btn-primary" type="button" onClick={bookClick}>Book Service</button><button className="btn-outline" type="button" onClick={toggleFavorite}>{favorite ? '♥ Favorited' : '♡ Favorite Service'}</button><button className="btn-outline" type="button" onClick={toggleProviderFavorite}>{providerFavorite ? 'Provider Saved' : 'Favorite Provider'}</button><Link className="btn-outline" to={`/report/service/${service.id}`}>Report Service</Link>{service.providerId ? <Link className="btn-outline" to={`/report/provider/${service.providerId}`}>Report Provider</Link> : null}</div></div></div>
    {showBooking ? <div className="mt-8">{currentUser ? <BookingForm service={service}/> : <LoginPromptModal message="Please login as a customer to book this service."/>}</div> : null}
    <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]"><div className="card p-5"><h2 className="text-2xl font-black">Reviews</h2>{reviews.length ? <div className="mt-3 space-y-3">{reviews.map((review) => <div key={review.id} className="rounded-xl bg-slate-50 p-3"><p className="text-amber-500">{'★'.repeat(review.rating || 0)}</p><p className="text-sm text-slate-700">{review.comment}</p><Link className="mt-2 inline-flex text-xs font-bold text-red-600" to={`/report/review/${review.id}`}>Report review</Link></div>)}</div> : <p className="mt-2 text-slate-600">No approved reviews yet.</p>}</div><div className="card p-5"><h2 className="text-2xl font-black">Contact options</h2><p className="mt-2 text-slate-600">Use WhatsApp, call, or booking request to confirm availability.</p></div></div>
    <div className="mt-10"><div className="flex items-center justify-between gap-4"><h2 className="text-2xl font-black">Similar services</h2><Link to={`/services?category=${service.categorySlug}`} className="btn-outline">View category</Link></div>{similar.length ? <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{similar.map((item) => <ServiceCard key={item.id} service={item}/>)}</div> : <p className="mt-4 text-slate-600">No similar services yet.</p>}</div>
  </section>;
}

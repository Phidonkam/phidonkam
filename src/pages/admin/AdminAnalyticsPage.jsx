import { useEffect, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InlineLoader from '../../components/common/InlineLoader';
import EmptyState from '../../components/common/EmptyState';
import { getAdminAnalytics } from '../../services/analyticsService';

function Stat({ label, value }) { return <div className="rounded-3xl border bg-white p-5 shadow-sm"><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-3xl font-black text-slate-900">{value ?? 0}</p></div>; }
function TopList({ title, items }) { return <section className="rounded-3xl border bg-white p-5"><h2 className="font-black">{title}</h2><div className="mt-3 space-y-2">{items?.length ? items.map((x) => <div key={x.label || x.id} className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 text-sm"><span className="min-w-0 break-words font-semibold">{x.label || x.title || x.serviceTitle || 'Untitled'}</span><span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 font-black text-emerald-800">{x.value ?? x.viewsCount ?? 0}</span></div>) : <EmptyState title="No data yet" description="This section will populate after real usage." />}</div></section>; }
export default function AdminAnalyticsPage(){
  const [data, setData] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(()=>{ getAdminAnalytics().then(setData).finally(()=>setLoading(false)); },[]);
  if (loading) return <InlineLoader label="Loading analytics..." />;
  return <div className="space-y-6"><PageHeader title="Analytics Dashboard" description="MVP launch metrics for PHIDONKAM growth, demand, and trust signals." />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Daily users" value={data.dailyUsers}/><Stat label="Weekly users" value={data.weeklyUsers}/><Stat label="Monthly users" value={data.monthlyUsers}/><Stat label="Providers" value={data.providerGrowth}/><Stat label="Customers" value={data.customerGrowth}/><Stat label="Bookings today" value={data.bookingsToday}/><Stat label="Bookings this month" value={data.bookingsThisMonth}/><Stat label="Completed bookings" value={data.completedBookings}/><Stat label="Pending bookings" value={data.pendingBookings}/><Stat label="Average rating" value={data.averageRating}/><Stat label="Reports submitted" value={data.reportsSubmitted}/><Stat label="KYC approvals" value={data.kycApprovals}/>
    </div>
    <div className="grid gap-4 lg:grid-cols-2"><TopList title="Popular categories" items={data.popularCategories}/><TopList title="Popular locations" items={data.popularLocations}/><TopList title="Top providers" items={data.topProviders}/><TopList title="Most viewed services" items={data.mostViewedServices}/><TopList title="Fraud trends" items={data.fraudTrends}/></div>
  </div>;
}

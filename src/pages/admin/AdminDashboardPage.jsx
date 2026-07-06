import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminStatsCard from '../../components/admin/AdminStatsCard';
import { getAdminStats, getAllProviders, getAllServicesForAdmin, getKycDocuments, getPendingReviews, getFraudReports } from '../../services/adminService';
import { getAuditLogs } from '../../services/auditLogService';

export default function AdminDashboardPage(){
  const [stats, setStats] = useState({});
  const [queues, setQueues] = useState({ providers:[], services:[], kyc:[], reviews:[], reports:[], audit:[] });
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ (async()=>{ setLoading(true); const [s, providers, services, kyc, reviews, reports, audit] = await Promise.all([getAdminStats(), getAllProviders(), getAllServicesForAdmin(), getKycDocuments(), getPendingReviews(), getFraudReports(), getAuditLogs()]); setStats(s || {}); setQueues({ providers: providers.filter(p=>p.providerStatus==='pending').slice(0,5), services: services.filter(x=>x.approvalStatus==='pending').slice(0,5), kyc: kyc.filter(x=>x.status==='pending').slice(0,5), reviews: reviews.slice(0,5), reports: reports.filter(x=>x.status==='open').slice(0,5), audit: audit.slice(0,5) }); setLoading(false); })(); },[]);
  const cards = [['Users', stats.totalUsers], ['Customers', stats.totalCustomers], ['Providers', stats.totalProviders], ['Pending Providers', stats.pendingProviders], ['Services', stats.totalServices], ['Pending Services', stats.pendingServices], ['Featured', stats.featuredServices], ['Pending KYC', stats.pendingKycDocuments], ['Pending Reviews', stats.pendingReviews], ['Open Reports', stats.openFraudReports], ['Critical Reports', stats.criticalFraudReports], ['Bookings', stats.totalBookings], ['Completed', stats.completedBookings]];
  return <div className="space-y-6">
    <div className="rounded-3xl bg-slate-900 p-5 text-white sm:p-6"><h1 className="text-2xl font-black">Admin Control Panel</h1><p className="mt-2 text-slate-300">Manage provider approval, services, KYC, reviews, reports, and users.</p></div>
    {loading ? <p className="rounded-3xl bg-white p-5">Loading admin data...</p> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([l,v])=><AdminStatsCard key={l} label={l} value={v}/>)}</div>}
    <div className="grid gap-4 lg:grid-cols-2">
      <Queue title="Provider approval queue" to="/admin/providers" items={queues.providers} empty="No pending providers" field="businessName"/>
      <Queue title="Service approval queue" to="/admin/services" items={queues.services} empty="No pending services" field="title"/>
      <Queue title="KYC review queue" to="/admin/kyc" items={queues.kyc} empty="No pending KYC documents" field="documentType"/>
      <Queue title="Review moderation queue" to="/admin/reviews" items={queues.reviews} empty="No pending reviews" field="serviceTitle"/>
      <Queue title="Fraud report summary" to="/admin/fraud-reports" items={queues.reports} empty="No open reports" field="reportType"/>
      <Queue title="Recent audit logs" to="/admin/audit-logs" items={queues.audit} empty="No audit logs yet" field="action"/>
      <div className="rounded-3xl border bg-white p-5"><h2 className="text-lg font-black">Quick actions</h2><div className="mt-4 grid gap-3 sm:grid-cols-2"><Link className="btn-primary" to="/admin/featured-services">Featured Services</Link><Link className="btn-primary" to="/admin/users">Manage Users</Link><Link className="btn-primary" to="/admin/trust-safety">Trust & Safety</Link><Link className="btn-primary" to="/admin/audit-logs">Audit Logs</Link><Link className="btn-primary" to="/admin/seed">Seed Data</Link></div></div>
    </div>
  </div>;
}
function Queue({title,to,items,empty,field}){ return <div className="rounded-3xl border bg-white p-5"><div className="flex items-center justify-between gap-3"><h2 className="font-black">{title}</h2><Link className="text-sm font-bold text-emerald-700" to={to}>Open</Link></div><div className="mt-3 space-y-2">{items?.length ? items.map(i=><div key={i.id} className="rounded-2xl bg-slate-50 p-3 text-sm font-semibold">{i[field] || i.name || i.title || i.id}</div>) : <p className="text-sm text-slate-500">{empty}</p>}</div></div> }

import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { deleteProviderService, getProviderServices, markServiceInactive, submitServiceForApproval } from '../../services/providerServiceService';
import ProviderServiceTable from '../../components/provider/ProviderServiceTable';
import ProviderEmptyState from '../../components/provider/ProviderEmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageLoader from '../../components/common/PageLoader';

export default function ProviderServicesPage() {
  const { currentUser } = useAuth();
  const [services, setServices] = useState([]); const [loading, setLoading] = useState(true); const [target, setTarget] = useState(null); const [busy, setBusy] = useState(false);
  const [filters, setFilters] = useState({ search: '', status: '', approvalStatus: '', sort: 'newest' });
  const load = async () => {
    if (!currentUser?.uid) {
      setServices([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const rows = await getProviderServices(currentUser.uid);
      setServices(rows);
    } catch (error) {
      console.error('Provider services failed to load:', error);
      toast.error(error?.message || 'Could not load your services. Please check Firestore rules or try again.');
      setServices([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [currentUser?.uid]);
  const filtered = useMemo(() => {
    let rows = [...services]; const term = filters.search.toLowerCase();
    if (term) rows = rows.filter((s)=>[s.title,s.categoryName,s.locationName].join(' ').toLowerCase().includes(term));
    if (filters.status) rows = rows.filter((s)=>s.status === filters.status);
    if (filters.approvalStatus) rows = rows.filter((s)=>s.approvalStatus === filters.approvalStatus);
    rows.sort((a,b)=> filters.sort === 'oldest' ? String(a.createdAt||'').localeCompare(String(b.createdAt||'')) : filters.sort === 'views' ? (b.viewsCount||0)-(a.viewsCount||0) : filters.sort === 'rating' ? (b.averageRating||0)-(a.averageRating||0) : String(b.createdAt||'').localeCompare(String(a.createdAt||'')) );
    return rows;
  }, [services, filters]);
  async function run(action, success) { setBusy(true); try { await action(); toast.success(success); setTarget(null); await load(); } catch (e) { toast.error(e.message || 'Action failed.'); } finally { setBusy(false); } }
  if (loading) return <PageLoader/>;
  return <div className="space-y-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 className="text-2xl font-bold">My services</h1><p className="text-slate-600">Search, edit, submit, and manage your provider services.</p></div><Link className="btn-primary" to="/provider/services/new">Add service</Link></div>
    <div className="card grid gap-3 p-4 md:grid-cols-4"><input className="input" placeholder="Search services" value={filters.search} onChange={(e)=>setFilters({...filters,search:e.target.value})}/><select className="input" value={filters.status} onChange={(e)=>setFilters({...filters,status:e.target.value})}><option value="">All statuses</option><option value="draft">Draft</option><option value="published">Published</option><option value="inactive">Inactive</option></select><select className="input" value={filters.approvalStatus} onChange={(e)=>setFilters({...filters,approvalStatus:e.target.value})}><option value="">All approval</option><option value="draft">Draft</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select><select className="input" value={filters.sort} onChange={(e)=>setFilters({...filters,sort:e.target.value})}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="views">Views</option><option value="rating">Rating</option></select></div>
    {filtered.length ? <ProviderServiceTable services={filtered} onDelete={setTarget} onSubmit={(s)=>run(()=>submitServiceForApproval(s.id,currentUser.uid),'Submitted for approval.')} onInactive={(s)=>run(()=>markServiceInactive(s.id,currentUser.uid),'Marked inactive.')}/> : <ProviderEmptyState title={services.length ? 'No matching services' : 'No services found'} message={services.length ? 'Try changing filters or add a new service.' : 'Services you create will appear here. If you just added one, refresh the page or check that it was saved under your provider account.'}/>}
    <ConfirmDialog open={Boolean(target)} title="Delete service?" message="This removes the service document and tries to delete its images. This cannot be undone." confirmLabel="Delete" loading={busy} onCancel={()=>setTarget(null)} onConfirm={()=>run(()=>deleteProviderService(target.id,currentUser.uid),'Service deleted.')}/>
  </div>;
}

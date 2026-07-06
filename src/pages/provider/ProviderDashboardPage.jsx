import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProviderServiceStats } from '../../services/providerServiceService';
import { getProviderInsights } from '../../services/analyticsService';
import ProviderStatsCard from '../../components/provider/ProviderStatsCard';
import ProviderStatusCard from '../../components/provider/ProviderStatusCard';
import ProviderServiceCard from '../../components/provider/ProviderServiceCard';
import ProviderEmptyState from '../../components/provider/ProviderEmptyState';
import PageLoader from '../../components/common/PageLoader';

const EMPTY_STATS = {
  total: 0,
  draft: 0,
  pending: 0,
  approved: 0,
  rejected: 0,
  featured: 0,
  views: 0,
  reviews: 0,
  averageRating: 0,
  services: [],
};

export default function ProviderDashboardPage() {
  const { currentUser, userProfile } = useAuth();
  const [stats, setStats] = useState(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadStats() {
      if (!currentUser?.uid) {
        setStats(EMPTY_STATS);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');
        const [providerStats, providerInsights] = await Promise.all([getProviderServiceStats(currentUser.uid), getProviderInsights(currentUser.uid).catch(() => null)]);
        if (!ignore) {
          setStats({ ...EMPTY_STATS, ...(providerStats || {}) });
          setInsights(providerInsights);
        }
      } catch (err) {
        console.error('Failed to load provider dashboard stats:', err);
        if (!ignore) {
          setStats(EMPTY_STATS);
          setError('Unable to load your provider statistics right now. You can still manage your services.');
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadStats();
    return () => { ignore = true; };
  }, [currentUser?.uid]);

  const safeStats = useMemo(() => ({ ...EMPTY_STATS, ...(stats || {}) }), [stats]);
  const recent = (safeStats.services || []).slice(0, 3);

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome, {userProfile?.businessName || userProfile?.name || 'Provider'}
          </h1>
          <p className="text-slate-600">Manage your services and prepare them for admin approval.</p>
        </div>
        <Link className="btn-primary" to="/provider/services/new">Add service</Link>
      </div>

      {error ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {error}
        </div>
      ) : null}

      <ProviderStatusCard profile={userProfile} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ProviderStatsCard label="Total services" value={safeStats.total} />
        <ProviderStatsCard label="Draft" value={safeStats.draft} />
        <ProviderStatsCard label="Pending approval" value={safeStats.pending} />
        <ProviderStatsCard label="Approved" value={safeStats.approved} />
        <ProviderStatsCard label="Rejected" value={safeStats.rejected} />
        <ProviderStatsCard label="Featured" value={safeStats.featured} />
        <ProviderStatsCard label="Total views" value={safeStats.views} />
        <ProviderStatsCard label="Average rating" value={safeStats.averageRating} />
      </div>


      {insights ? (
        <section className="card p-5">
          <h2 className="text-lg font-bold">Provider insights</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ProviderStatsCard label="Favorites" value={insights.favorites} />
            <ProviderStatsCard label="Completed jobs" value={insights.completedJobs} />
            <ProviderStatsCard label="Conversion rate" value={`${insights.conversionRate || 0}%`} />
            <ProviderStatsCard label="Monthly activity" value={insights.monthlyActivity} />
          </div>
          {insights.mostViewedService ? <p className="mt-3 text-sm text-slate-600">Most viewed service: <strong>{insights.mostViewedService.title}</strong></p> : null}
        </section>
      ) : null}

      <div className="card p-5">
        <h2 className="text-lg font-bold">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link className="btn-outline" to="/provider/services">View my services</Link>
          <Link className="btn-outline" to="/provider/kyc">KYC upload</Link>
          <Link className="btn-outline" to="/provider/business-hours">Business hours</Link>
          <Link className="btn-outline" to="/provider/profile-status">Profile status</Link>
          <Link className="btn-outline" to="/profile">Edit profile</Link>
        </div>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">Recent services</h2>
          <Link className="text-sm font-semibold text-brand-700" to="/provider/services">View all</Link>
        </div>
        {recent.length ? (
          <div className="space-y-4">
            {recent.map((service) => <ProviderServiceCard key={service.id} service={service} />)}
          </div>
        ) : <ProviderEmptyState />}
      </section>
    </div>
  );
}

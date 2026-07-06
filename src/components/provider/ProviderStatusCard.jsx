import { Link } from 'react-router-dom';
import StatusBadge from '../common/StatusBadge';
export default function ProviderStatusCard({ profile }) {
  const providerStatus = profile?.providerStatus || 'pending';
  const kycStatus = profile?.kycStatus || 'not_submitted';
  const verificationStatus = profile?.verificationStatus || 'unverified';
  const message = providerStatus === 'approved'
    ? 'Your provider profile is approved. Approved services can appear publicly.'
    : providerStatus === 'rejected'
      ? (profile?.providerRejectionReason || 'Your provider profile was rejected. Please update your profile and contact support.')
      : providerStatus === 'suspended'
        ? 'Your provider account is suspended. Service creation and submission are blocked.'
        : 'Your provider account is pending admin review. You may prepare services, but they will go live only after approval.';
  return <div className="card p-5">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div><h2 className="text-lg font-bold text-slate-900">Provider profile status</h2><p className="mt-1 text-sm text-slate-600">{message}</p></div>
      <StatusBadge status={providerStatus}/>
    </div>
    <div className="mt-4 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-slate-50 p-3 text-sm"><b>KYC:</b> {kycStatus}</div><div className="rounded-xl bg-slate-50 p-3 text-sm"><b>Verification:</b> {verificationStatus}</div><div className="rounded-xl bg-slate-50 p-3 text-sm"><b>Provider:</b> {providerStatus}</div></div>
    <div className="mt-4 flex flex-wrap gap-3"><Link className="btn-outline" to="/profile">Edit profile</Link><Link className="btn-outline" to="/provider/profile-status">View details</Link></div>
  </div>;
}

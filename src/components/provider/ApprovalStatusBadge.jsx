export default function ApprovalStatusBadge({ status }) {
  const label = status || 'draft';
  const map = { approved: 'bg-emerald-50 text-emerald-700 border-emerald-200', pending: 'bg-blue-50 text-blue-700 border-blue-200', rejected: 'bg-red-50 text-red-700 border-red-200', suspended: 'bg-red-50 text-red-700 border-red-200', draft: 'bg-slate-100 text-slate-700 border-slate-200' };
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${map[label] || map.draft}`}>{label}</span>;
}

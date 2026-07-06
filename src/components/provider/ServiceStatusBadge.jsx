export default function ServiceStatusBadge({ status }) {
  const label = status || 'draft';
  const cls = label === 'published' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : label === 'inactive' ? 'bg-slate-100 text-slate-700 border-slate-200' : 'bg-amber-50 text-amber-700 border-amber-200';
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${cls}`}>{label}</span>;
}

export default function AdminFilterBar({ search, setSearch, status, setStatus, options=[] }) {
  return <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="grid gap-3 md:grid-cols-[1fr_220px]">
      <input className="min-h-11 w-full rounded-2xl border border-slate-200 px-4 outline-none focus:border-emerald-500" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search..." />
      <select className="min-h-11 w-full rounded-2xl border border-slate-200 px-4 outline-none focus:border-emerald-500" value={status} onChange={(e)=>setStatus(e.target.value)}>
        <option value="all">All status</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  </div>;
}

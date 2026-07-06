import { Link } from 'react-router-dom';
export default function MobileDashboardNav({ links=[] }){if(!links.length)return null;return <div className="md:hidden"><div className="flex gap-2 overflow-x-auto pb-2">{links.map(([to,label])=><Link key={to} to={to} className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700">{label}</Link>)}</div></div>}

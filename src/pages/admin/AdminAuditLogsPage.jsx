import { useEffect, useMemo, useState } from 'react';
import { getAuditLogs } from '../../services/auditLogService';
import AuditLogCard from '../../components/admin/AuditLogCard';
import EmptyState from '../../components/common/EmptyState';
export default function AdminAuditLogsPage(){ const [logs,setLogs]=useState([]); const [search,setSearch]=useState(''); useEffect(()=>{ getAuditLogs().then(setLogs); },[]); const filtered=useMemo(()=>logs.filter(l=>JSON.stringify(l).toLowerCase().includes(search.toLowerCase())),[logs,search]); return <div className="space-y-4"><input className="input" placeholder="Search audit logs..." value={search} onChange={e=>setSearch(e.target.value)}/>{filtered.length?<div className="grid gap-3 lg:grid-cols-2">{filtered.map(l=><AuditLogCard key={l.id} log={l}/>)}</div>:<EmptyState title="No audit logs" description="Admin and marketplace actions will appear here."/>}</div>; }

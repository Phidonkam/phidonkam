export function formatCurrency(value){ const amount = Number(value || 0); return amount ? `₹${amount.toLocaleString('en-IN')}` : 'Price on request'; }
export function formatDate(value){ try{ const date = value?.toDate ? value.toDate() : new Date(value); return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }); }catch{return '—';}}
export function safeText(value, fallback='—'){ return value === null || value === undefined || value === '' ? fallback : String(value); }

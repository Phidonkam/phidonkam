import { useState } from 'react';

export default function AdminReasonModal({ open, title='Admin action', label='Reason', confirmText='Confirm', onClose, onConfirm }) {
  const [reason, setReason] = useState('');
  if (!open) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
    <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-xl">
      <h2 className="text-lg font-black text-slate-900">{title}</h2>
      <label className="mt-4 block text-sm font-semibold text-slate-700">{label}</label>
      <textarea className="mt-2 min-h-28 w-full rounded-2xl border border-slate-200 p-3 outline-none focus:border-emerald-500" value={reason} onChange={(e)=>setReason(e.target.value)} placeholder="Write a clear reason..." />
      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button className="rounded-2xl border px-4 py-3 font-bold" onClick={onClose}>Cancel</button>
        <button className="rounded-2xl bg-slate-900 px-4 py-3 font-bold text-white" onClick={()=>{ onConfirm?.(reason || 'Updated by admin'); setReason(''); }}> {confirmText} </button>
      </div>
    </div>
  </div>;
}

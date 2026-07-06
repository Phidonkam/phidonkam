export default function ToggleField({ label, checked, onChange, helper }) {
  return <label className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
    <span><span className="block font-medium text-slate-800">{label}</span>{helper && <span className="text-sm text-slate-500">{helper}</span>}</span>
    <input type="checkbox" className="h-5 w-5 accent-brand-700" checked={Boolean(checked)} onChange={(e)=>onChange?.(e.target.checked)}/>
  </label>;
}

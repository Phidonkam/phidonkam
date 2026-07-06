export default function ContactOptionsEditor({ value = { phone: true, whatsapp: true, email: false }, onChange }) {
  const current = { phone: true, whatsapp: true, email: false, ...value };
  const toggle = (key) => onChange?.({ ...current, [key]: !current[key] });
  return <div className="grid gap-3 sm:grid-cols-3">
    {['phone','whatsapp','email'].map((key) => <label key={key} className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium capitalize">
      <input type="checkbox" className="h-5 w-5 accent-brand-700" checked={Boolean(current[key])} onChange={()=>toggle(key)}/>{key}
    </label>)}
  </div>;
}

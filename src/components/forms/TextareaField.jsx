export default function TextareaField({ label, error, className = '', ...props }) {
  return <label className={`block ${className}`}><span className="mb-1 block text-sm font-semibold text-slate-700">{label}</span><textarea className="input min-h-28 resize-y" {...props}/>{error && <span className="mt-1 block text-sm text-red-600">{error}</span>}</label>;
}

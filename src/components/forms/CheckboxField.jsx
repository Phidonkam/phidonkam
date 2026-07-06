export default function CheckboxField({ label, error, className = '', ...props }) {
  return <label className={`flex items-start gap-3 text-sm text-slate-700 ${className}`}><input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300" {...props}/><span>{label}{error && <span className="mt-1 block text-red-600">{error}</span>}</span></label>;
}

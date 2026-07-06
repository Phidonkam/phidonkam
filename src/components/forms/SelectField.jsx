export default function SelectField({ label, error, children, className = '', ...props }) {
  return <label className={`block ${className}`}><span className="mb-1 block text-sm font-semibold text-slate-700">{label}</span><select className="input" {...props}>{children}</select>{error && <span className="mt-1 block text-sm text-red-600">{error}</span>}</label>;
}

export default function InputField({ label, error, className = '', ...props }) {
  return <label className={`block ${className}`}><span className="mb-1 block text-sm font-semibold text-slate-700">{label}</span><input className="input" {...props}/>{error && <span className="mt-1 block text-sm text-red-600">{error}</span>}</label>;
}

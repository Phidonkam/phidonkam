export default function EmptyState({ title = 'Nothing found', description = 'Try changing your filters or search term.', action }) {
  return <div className="card flex min-h-52 flex-col items-center justify-center p-6 text-center"><div className="text-4xl">🔎</div><h2 className="mt-3 text-xl font-black">{title}</h2><p className="mt-2 max-w-md text-slate-600">{description}</p>{action ? <div className="mt-5">{action}</div> : null}</div>;
}

import { Link, useRouteError } from 'react-router-dom';
export default function RouteErrorElement(){
  const error = useRouteError();
  if (import.meta.env.DEV) console.error('Route error', error);
  return <div className="min-h-screen bg-slate-50 px-4 py-12"><div className="mx-auto max-w-xl card p-6 text-center"><p className="text-sm font-bold uppercase tracking-wide text-red-600">Route error</p><h1 className="mt-2 text-2xl font-black">This page could not be opened.</h1><p className="mt-3 text-slate-600">The app recovered safely. You can reload or return home.</p><div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"><button className="btn-primary" onClick={()=>window.location.reload()}>Reload</button><Link className="btn-outline" to="/">Go home</Link></div></div></div>;
}

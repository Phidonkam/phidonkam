import { Link } from 'react-router-dom';
export default function ProviderEmptyState({ title = 'No services yet', message = 'Add your first service and submit it for admin approval.' }) {
  return <div className="card p-8 text-center"><h3 className="text-lg font-bold text-slate-900">{title}</h3><p className="mx-auto mt-2 max-w-md text-slate-600">{message}</p><Link className="btn-primary mt-5" to="/provider/services/new">Add service</Link></div>;
}

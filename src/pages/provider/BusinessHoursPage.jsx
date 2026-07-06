import { Link } from 'react-router-dom';
import BusinessHoursEditor from '../../components/provider/BusinessHoursEditor';
import { defaultBusinessHours } from '../../validations/serviceSchemas';
export default function BusinessHoursPage(){ return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Business hours</h1><p className="text-slate-600">Business hours are edited inside each service in Phase 5 so every listing can have its own availability.</p></div><div className="card p-5"><BusinessHoursEditor value={defaultBusinessHours} onChange={()=>{}}/><div className="mt-5"><Link className="btn-primary" to="/provider/services/new">Add service with hours</Link></div></div></div>; }

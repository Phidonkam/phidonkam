import { Link } from 'react-router-dom';
export default function ReportSuccessCard(){ return <div className="card p-6 text-center"><h2 className="text-2xl font-black text-emerald-700">Report submitted</h2><p className="mt-2 text-slate-600">Thank you. The admin trust & safety team will review it.</p><Link className="btn-primary mt-5" to="/services">Browse services</Link></div>; }
